// Definition of done: three checks a tool runs, no eyeballs needed.
//   1. unit tests        (node test.mjs)
//   2. compiler warnings (javac -Xlint:all -Werror on src/)
//   3. smoke test        (start the app like a user would, sort the five gifts in gifts.csv, check the order)
// Usage: node done.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'out-done');

function javaFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? javaFiles(p) : p.endsWith('.java') ? [p] : [];
  });
}

function sh(cmd, args) {
  try {
    return { ok: true, text: execFileSync(cmd, args, { encoding: 'utf8', cwd: root, stdio: 'pipe' }) };
  } catch (e) {
    return { ok: false, text: `${e.stdout ?? ''}${e.stderr ?? ''}` };
  }
}

let failed = 0;
function report(label, ok, detail = '') {
  console.log((ok ? 'ok   ' : 'FAIL ') + label);
  if (!ok) {
    failed++;
    if (detail) console.log(detail.trim().split(/\r?\n/).map((l) => '       ' + l).join('\n'));
  }
}

// 1. Unit tests
const unit = sh('node', ['test.mjs']);
report('unit tests (node test.mjs)', unit.ok, unit.ok ? '' : unit.text.split(/\r?\n/).filter((l) => /FAIL|error/i.test(l)).join('\n'));

// 2. Compiler warnings
const lintOut = join(out, 'lint');
rmSync(out, { recursive: true, force: true });
mkdirSync(lintOut, { recursive: true });
const lint = sh('javac', ['--release', '21', '-Xlint:all', '-Werror', '-d', lintOut, ...javaFiles(join(root, 'src'))]);
report('no compiler warnings (javac -Xlint:all -Werror)', lint.ok, lint.text);

// 3. Smoke test
const appOut = join(out, 'app');
mkdirSync(appOut, { recursive: true });
const build = sh('javac', ['--release', '21', '-d', appOut, ...javaFiles(join(root, 'src'))]);
if (!build.ok) {
  report('smoke: the app compiles', false, build.text);
} else {
  const run = (args) => {
    const r = sh('java', ['-cp', appOut, 'workshop.Workshop', ...args]);
    const lines = r.text.trim().split(/\r?\n/);
    return { title: lines[0], ids: lines.slice(1).map((l) => l.trim().split(' ')[0]) };
  };
  const expect = (label, got, want) => {
    const ok = JSON.stringify(got) === JSON.stringify(want);
    report(label, ok, ok ? '' : `want ${JSON.stringify(want)}\ngot  ${JSON.stringify(got)}`);
  };
  expect('smoke: default run sorts by weight', run([]), { title: 'Sorted by weight:', ids: ['g3', 'g4', 'g1', 'g5', 'g2'] });
  expect('smoke: "size" run sorts by size', run(['size']), { title: 'Sorted by size:', ids: ['g3', 'g1', 'g5', 'g4', 'g2'] });
}

console.log(failed ? `NOT DONE: ${failed} check(s) failed` : 'DONE: all checks passed');
process.exit(failed ? 1 : 0);
