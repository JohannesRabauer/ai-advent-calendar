// Compiles the workshop and runs the cases of RouteCheck.java.
//   node check.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

rmSync('out', { recursive: true, force: true });
mkdirSync('out', { recursive: true });
try {
  execFileSync('javac', ['--release', '21', '-d', 'out', '-sourcepath', 'src', 'checks/RouteCheck.java'],
    { stdio: ['ignore', 'pipe', 'pipe'] });
  process.stdout.write(execFileSync('java', ['-cp', 'out', 'RouteCheck'], { stdio: ['ignore', 'pipe', 'pipe'] }));
} catch (error) {
  process.stdout.write(String(error.stdout ?? ''));
  process.stderr.write(String(error.stderr ?? ''));
  process.exit(1);
}
