// Switches the gate guard on for this folder: Claude Code, Copilot CLI, IBM Bob and a git pre-commit.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const put = (from, to) => {
  mkdirSync(dirname(join(root, to)), { recursive: true });
  copyFileSync(join(root, 'hooks', from), join(root, to));
  console.log(`wrote ${to}`);
};

put('claude-settings.json', '.claude/settings.json');
put('copilot-hooks.json', '.github/hooks/gate-guard.json');
put('bob-settings.json', '.bob/settings.json');
if (existsSync(join(root, '.git'))) {
  execFileSync('git', ['config', 'core.hooksPath', 'hooks'], { cwd: root });
  console.log('git pre-commit hook on (core.hooksPath = hooks)');
} else {
  console.log('no git repository here: the pre-commit hook is skipped (run git init first to use it)');
}
