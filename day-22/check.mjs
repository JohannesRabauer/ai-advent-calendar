// Compiles the workshop and runs the check of one task.
//   node check.mjs      runs the checks of all five tasks
//   node check.mjs 3    runs the check of task 3
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const checks = {
  1: 'IsHeavyCheck',
  2: 'IsEmptyCheck',
  3: 'SizeLabelCheck',
  4: 'TotalLineCheck',
  5: 'SleighPackerCheck',
};
const wanted = process.argv[2] ? [process.argv[2]] : Object.keys(checks);
let failed = 0;

for (const task of wanted) {
  const check = checks[task];
  if (!check) {
    console.error(`Unknown task "${task}". Choose 1 to 5.`);
    process.exit(2);
  }
  const out = `out/task${task}`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  try {
    execFileSync('javac', ['--release', '21', '-d', out, '-sourcepath', 'src', `checks/${check}.java`],
      { stdio: ['ignore', 'pipe', 'pipe'] });
    process.stdout.write(execFileSync('java', ['-cp', out, check], { stdio: ['ignore', 'pipe', 'pipe'] }));
    console.log(`PASS task ${task}`);
  } catch (error) {
    failed++;
    process.stdout.write(String(error.stdout ?? ''));
    process.stderr.write(String(error.stderr ?? ''));
    console.log(`FAIL task ${task}`);
  }
}
process.exit(failed ? 1 : 0);
