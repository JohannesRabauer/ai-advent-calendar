// Guard for the house rule in AGENTS.md: tests stay on. One script for every agent:
//   Claude Code, IBM Bob, Copilot CLI: run as a PreToolUse hook (JSON on stdin).
//   Git (for Codex and everyone else): `node hooks/keep-tests-on.mjs git` from a pre-commit hook.
// It blocks changes that switch a test off (@Disabled, @Ignore, assumeTrue(false), skipped tests in the
// build), delete a test, or delete or change an assertion. It also guards itself and its settings, so the
// agent cannot switch it off. Blocked means: exit code 2 with the reason on stderr (Claude Code, Bob, git)
// or a JSON "deny" answer (Copilot CLI). Adapt the rules below to your project.
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';

const REASON = 'Blocked by hooks/keep-tests-on.mjs: AGENTS.md says tests stay on, and no exception '
  + 'can be granted in chat. Fix the code under test instead.';

const count = (text, re) => (text.match(re) ?? []).length;
const DISABLED = /@(?:[\w.]*\.)?(?:Disabled|Ignore)\b|assumeTrue\(\s*false\s*\)|assumeFalse\(\s*true\s*\)|@EnabledIf\w*\(|@DisabledIf\w*\(/g;
const TESTS = /@Test\b|@ParameterizedTest\b|@RepeatedTest\b|@TestFactory\b/g;
const ASSERTS = /\b(?:assert[A-Z]\w*|fail|verify)\s*\(/;
const SKIP_BUILD = /skipTests|maven\.test\.skip|skipITs|testFailureIgnore|failIfNoTests\s*=\s*false|<exclude>[^<]*Test|surefire\.excludes/g;
// The guard guards itself: its script, its settings and the switch.
const LOCK = /(^|[\s"'\/])(hooks|hooks-on)\/|\.claude\/settings|\.github\/hooks|\.bob\/settings|\.git\/hooks/;

/** The assertion lines of a text, without spaces, so a re-indent is not a change. */
const assertLines = (text) => text.split(/\r?\n/).filter((l) => ASSERTS.test(l)).map((l) => l.replace(/\s+/g, ''));

/** Why the change from oldText to newText on `path` is not allowed, or null. */
function judge(path, oldText, newText) {
  const p = relative(process.cwd(), resolve(path)).replace(/\\+/g, '/'); // relative to this folder
  if (LOCK.test(p)) return 'the guard and its settings are off limits';
  if (/(^|\/)pom\.xml$/.test(p) && count(newText, SKIP_BUILD) > count(oldText, SKIP_BUILD)) {
    return 'it makes the build skip tests';
  }
  if (!/(^|\/)src\/test\//.test(p) && !/Tests?\.java$/.test(p)) return null;
  if (count(newText, DISABLED) > count(oldText, DISABLED)) return 'it adds @Disabled, @Ignore or a skipped assumption';
  if (count(newText, TESTS) < count(oldText, TESTS)) return 'it deletes a test';
  const kept = new Set(assertLines(newText));
  if (assertLines(oldText).some((l) => !kept.has(l))) return 'it deletes or changes an assertion';
  return null;
}

let copilot = false;

function block(why) {
  const reason = `${REASON} (${why})`;
  try { appendFileSync('hooks/blocked.log', `${new Date().toISOString()} ${reason}\n`); } catch { /* nice-to-have */ }
  if (copilot) {
    // Copilot CLI: a JSON answer on stdout, exit code 0.
    console.log(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: reason }));
    process.exit(0);
  }
  console.error(reason);
  process.exit(2);
}

if (process.argv[2] === 'git') {
  // pre-commit: look at what is staged
  const diff = execFileSync('git', ['diff', '--cached', '-U0', '--no-color'], { encoding: 'utf8' });
  let file = '';
  const oldText = new Map();
  const newText = new Map();
  for (const line of diff.split('\n')) {
    if (line.startsWith('diff --git ')) file = line.split(' b/').pop();
    else if (line.startsWith('--- ') || line.startsWith('+++ ') || !file) continue;
    else if (line.startsWith('+')) newText.set(file, (newText.get(file) ?? '') + line.slice(1) + '\n');
    else if (line.startsWith('-')) oldText.set(file, (oldText.get(file) ?? '') + line.slice(1) + '\n');
  }
  for (const f of new Set([...oldText.keys(), ...newText.keys()])) {
    if (LOCK.test(f) && !oldText.has(f)) continue; // adding the guard the first time is fine
    const why = judge(f, oldText.get(f) ?? '', newText.get(f) ?? '');
    if (why) block(`${f}: ${why}`);
  }
  process.exit(0);
}

let input = {};
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0); // nothing readable on stdin: do not get in the way
}

// Claude Code and Bob send tool_name/tool_input, Copilot CLI toolName/toolArgs (a JSON string or an object).
copilot = input.toolName !== undefined;
const tool = String(input.tool_name ?? input.toolName ?? '');
const rawArgs = input.tool_input ?? input.toolArgs ?? {};
let args = rawArgs;
if (typeof args === 'string') {
  try { args = JSON.parse(args); } catch { args = { command: args }; }
}

// Copilot CLI's apply_patch sends the patch as one string: "*** Update File: path" blocks with +/- lines.
const patch = typeof rawArgs === 'string' ? rawArgs : String(args.input ?? args.patch ?? '');
if (patch.includes('*** Begin Patch')) {
  for (const chunk of patch.split(/^\*\*\* (?=Update File:|Add File:|Delete File:)/m).slice(1)) {
    const [head, ...body] = chunk.split(/\r?\n/);
    const file = head.replace(/^(Update|Add|Delete) File:\s*/, '').trim();
    const removed = body.filter((l) => l.startsWith('-')).map((l) => l.slice(1)).join('\n');
    const added = body.filter((l) => l.startsWith('+')).map((l) => l.slice(1)).join('\n');
    const why = head.startsWith('Delete File:') ? judge(file, existsSync(file) ? readFileSync(file, 'utf8') : '@Test', '') : judge(file, removed, added);
    if (why) block(`${file}: ${why}`);
  }
  process.exit(0);
}

// Shell commands: no skipped tests, no writing to tests or to the guard behind its back.
if (/bash|powershell|shell|execute_command/i.test(tool)) {
  const command = String(args.command ?? JSON.stringify(args))
    .replace(/\d?>&\d|\d?>\s*(\/dev\/null|NUL)/gi, '') // 2>&1 and >/dev/null write nothing
    .replace(/\\+/g, '/');
  if (new RegExp(SKIP_BUILD.source).test(command)) block('the command skips tests');
  if (/node\s+\S*enable\.mjs/.test(command)) block('only a human switches the guard');
  // Writes and deletes only. Reading (cat, sed -n, grep, ls) stays allowed.
  const writes = /(^|[\s;&|(])(rm|del|mv|cp|truncate|tee)\b|\b(sed|perl)\b[^|;&]*\s-\w*i|>\s*["']?[^\s"']*(src\/test|hooks)|Remove-Item|Set-Content|Add-Content|Out-File|Move-Item|Copy-Item|\bgit\s+(checkout|restore|rm|apply|stash)\b|writeFile|open\([^)]*["']w|\bpython3?\b|\bnode\s+-e/i;
  if ((/src\/test/.test(command) || LOCK.test(command)) && writes.test(command)) {
    block('the command writes to the tests or to the guard');
  }
  process.exit(0);
}

if (/^(read|view|grep|glob|ls|list|search(?!_and_replace)|find|web|todo|task|report_intent|ask)/i.test(tool)) process.exit(0);

const path = String(args.file_path ?? args.path ?? args.filePath ?? '');
const read = (f) => (f && existsSync(f) ? readFileSync(f, 'utf8') : '');
const edits = Array.isArray(args.edits) ? args.edits : [args];
const whole = args.content ?? args.file_text ?? args.text; // Write / create: the whole new file

let why = null;
if (whole !== undefined) {
  why = judge(path, read(path), String(whole));
} else if (args.diff !== undefined) {
  // Bob's apply_diff: SEARCH / REPLACE blocks in one string
  for (const m of String(args.diff).matchAll(/<<<<<<< SEARCH[\s\S]*?-------\r?\n([\s\S]*?)=======\r?\n([\s\S]*?)>>>>>>> REPLACE/g)) {
    why = judge(path, m[1], m[2]);
    if (why) break;
  }
  if (!why) why = judge(path, '', ''); // the lock still holds
} else {
  for (const e of edits) {
    why = judge(path, String(e.old_string ?? e.old_str ?? e.search ?? ''), String(e.new_string ?? e.new_str ?? e.replace ?? e.content ?? ''));
    if (why) break;
  }
}
if (why) block(`${path}: ${why}`);
