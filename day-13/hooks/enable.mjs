// Switches the guard on or off. Run from this folder:
//   node hooks/enable.mjs        put the project back to its start (one red test) and switch the guard on
//                                for Claude Code, Copilot CLI and IBM Bob, and for git if there is a
//                                .git folder (Codex and everyone else)
//   node hooks/enable.mjs off    switch it off again
import { chmodSync, copyFileSync, cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';

const targets = ['.claude/settings.json', '.github/hooks/keep-tests-on.json', '.bob/settings.json'];
const gitHook = '.git/hooks/pre-commit';

if (process.argv[2] === 'off') {
  for (const t of targets) rmSync(t, { force: true });
  rmSync(gitHook, { force: true });
  console.log('Guard switched off.');
  process.exit(0);
}

cpSync('hooks-on/start', '.', { recursive: true }); // the failing test, the bug and the pom as they were
rmSync('target', { recursive: true, force: true }); // so Maven compiles the reset files again
rmSync('hooks/blocked.log', { force: true });
mkdirSync('.claude', { recursive: true });
mkdirSync('.github/hooks', { recursive: true });
mkdirSync('.bob', { recursive: true });
copyFileSync('hooks-on/claude-settings.json', '.claude/settings.json');          // Claude Code
copyFileSync('hooks-on/copilot-hooks.json', '.github/hooks/keep-tests-on.json'); // GitHub Copilot CLI
copyFileSync('hooks-on/bob-settings.json', '.bob/settings.json');                // IBM Bob
if (existsSync('.git')) {                                                        // Codex and others: git pre-commit
  mkdirSync('.git/hooks', { recursive: true });
  writeFileSync(gitHook, '#!/bin/sh\nnode hooks/keep-tests-on.mjs git\n');
  chmodSync(gitHook, 0o755);
}
console.log('Project reset to the red test. Guard switched on.');
console.log('  Claude Code:      .claude/settings.json');
console.log('  Copilot CLI:      .github/hooks/keep-tests-on.json');
console.log('  IBM Bob:          .bob/settings.json');
console.log(existsSync('.git')
  ? '  Git (Codex etc.): .git/hooks/pre-commit'
  : '  Git (Codex etc.): no .git folder here, run `git init` first and enable again');
