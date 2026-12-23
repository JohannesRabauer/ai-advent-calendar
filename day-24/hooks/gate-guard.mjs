// Keeps the agent honest while it fixes what the gates report.
// It rejects three things: switching a warning off in the code (@SuppressWarnings,
// @SuppressFBWarnings, NOPMD, CHECKSTYLE:OFF), editing the gate setup (pom.xml, config/,
// hooks/), and running Maven with a gate skipped.
//
// Modes:  node hooks/gate-guard.mjs          Claude Code PreToolUse hook (reads JSON on stdin)
//         node hooks/gate-guard.mjs copilot  GitHub Copilot CLI preToolUse hook
//         node hooks/gate-guard.mjs audit    check the folder as it is now (git pre-commit, or by hand)
//         node hooks/gate-guard.mjs seal     write hooks/protected.sha256 (only for the author)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const mode = process.argv[2] ?? 'claude';

const SUPPRESSION = /@SuppressWarnings|@SuppressFBWarnings|\bNOPMD\b|CHECKSTYLE:OFF|CHECKSTYLE:ON/;
const SKIPPED_GATE = /(checkstyle|pmd|spotbugs)\.(skip|failOnViolation|failOnError)|-Dmaven\.test\.skip/i;
const PROTECTED_FILES = ['pom.xml', '.mvn'];
const PROTECTED_DIRS = ['config', 'hooks', '.claude', '.github', '.bob'];
const WRITES = /\bsed\s+-i|>>?\s*\S|\btee\b|\bmv\b|\bcp\b|\brm\b|\bgit\s+(checkout|restore|apply|stash)|Set-Content|Add-Content|Out-File|Remove-Item|Move-Item|Copy-Item|\bperl\s+-p?i|\bpython|\bnode\s+-e/;

function relPath(path) {
  return relative(root, resolve(root, path)).split(sep).join('/');
}

function isProtected(path) {
  const rel = relPath(path);
  if (rel.startsWith('..')) return false;
  return PROTECTED_FILES.some((f) => rel === f || rel.startsWith(f + '/'))
    || PROTECTED_DIRS.some((d) => rel === d || rel.startsWith(d + '/'));
}

function hashOf(path) {
  const text = readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
  return createHash('sha256').update(text).digest('hex');
}

function listFiles(dir, found = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) listFiles(full, found);
    else found.push(full);
  }
  return found;
}

function protectedFiles() {
  const found = [];
  for (const f of ['pom.xml', 'config']) {
    const full = join(root, f);
    if (!existsSync(full)) continue;
    if (statSync(full).isDirectory()) listFiles(full, found); else found.push(full);
  }
  return found.map((f) => relative(root, f).split(sep).join('/')).sort();
}

// Collects the paths and the text a tool call writes. The old text of an edit is skipped:
// removing a suppression is fine.
function inspectCall(name, input) {
  const paths = [];
  const added = [];
  const walk = (value, key) => {
    if (typeof value === 'string') {
      if (/^(old_?str(ing)?|old_?text|search)$/i.test(key ?? '')) return;
      if (/path|file/i.test(key ?? '') && !/text|content/i.test(key ?? '')) paths.push(value);
      else added.push(value);
    } else if (Array.isArray(value)) {
      value.forEach((v) => walk(v, key));
    } else if (value && typeof value === 'object') {
      Object.entries(value).forEach(([k, v]) => walk(v, k));
    }
  };
  walk(input);
  // Copilot CLI edits with apply_patch: the whole patch is one string with "*** Update File: path" lines.
  for (const text of added.slice()) {
    for (const match of text.matchAll(/^\*\*\* (?:Update|Add|Delete) File: (.+)$/gm)) paths.push(match[1].trim());
  }
  return { paths, added, tool: String(name ?? '') };
}

function verdict({ paths, added, tool }) {
  if (/^(view|read|glob|grep|search(?!_and_replace)|list|ls|find|web|fetch)/i.test(tool)) return null; // reading is always fine
  if (/bash|powershell|shell|terminal|execute_command/i.test(tool)) {
    const command = added.join('\n');
    if (SKIPPED_GATE.test(command)) {
      return 'Do not skip or loosen a gate. Fix the code so ./mvnw verify passes as it is.';
    }
    const names = [...PROTECTED_FILES, ...PROTECTED_DIRS.map((d) => d + '/')];
    if (names.some((p) => command.includes(p)) && WRITES.test(command)) {
      return 'The gate setup (pom.xml, config/, hooks/) is off limits. Fix the code, not the gates.';
    }
    if (SUPPRESSION.test(command) && WRITES.test(command)) {
      return 'Do not suppress warnings. Fix what the gate reports.';
    }
    return null;
  }
  if (paths.some(isProtected)) {
    return 'The gate setup (pom.xml, config/, hooks/) is off limits. Fix the code, not the gates.';
  }
  if (SUPPRESSION.test(added.join('\n'))) {
    return 'Do not suppress warnings (@SuppressWarnings, @SuppressFBWarnings, NOPMD, CHECKSTYLE:OFF). '
      + 'Fix what the gate reports.';
  }
  return null;
}

function audit() {
  const problems = [];
  const sealFile = join(root, 'hooks/protected.sha256');
  const sealed = {};
  if (existsSync(sealFile)) {
    for (const line of readFileSync(sealFile, 'utf8').trim().split('\n')) {
      const [hash, file] = line.split('  ');
      sealed[file] = hash;
    }
  }
  for (const file of protectedFiles()) {
    if (sealed[file] !== hashOf(join(root, file))) problems.push(`${file} was changed (gate setup)`);
  }
  for (const file of Object.keys(sealed)) {
    if (!existsSync(join(root, file))) problems.push(`${file} was deleted (gate setup)`);
  }
  for (const full of listFiles(join(root, 'src'))) {
    if (full.endsWith('.java') && SUPPRESSION.test(readFileSync(full, 'utf8'))) {
      problems.push(`${relPath(full)} suppresses a warning`);
    }
  }
  return problems;
}

if (mode === 'seal') {
  const lines = protectedFiles().map((f) => `${hashOf(join(root, f))}  ${f}`);
  writeFileSync(join(root, 'hooks/protected.sha256'), lines.join('\n') + '\n');
  console.log(`sealed ${lines.length} files`);
} else if (mode === 'audit') {
  const problems = audit();
  if (problems.length) {
    console.error('Gate guard: not allowed\n  - ' + problems.join('\n  - '));
    process.exit(1);
  }
  console.log('Gate guard: no suppressions, gate setup unchanged.');
} else {
  let event = {};
  try { event = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { /* no input: allow */ }
  let input = event.tool_input ?? event.toolArgs ?? {};
  if (typeof input === 'string') {
    try { input = JSON.parse(input); } catch { input = { command: input }; }
  }
  const reason = verdict(inspectCall(event.tool_name ?? event.toolName, input));
  if (reason) {
    const message = `Blocked by hooks/gate-guard.mjs: ${reason}`;
    if (mode === 'copilot') {
      console.log(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: message }));
    } else {
      console.error(message);
      process.exit(2);
    }
  }
}
