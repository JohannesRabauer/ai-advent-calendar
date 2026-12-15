// Unit tests: compiles src/ and test/ and runs SorterTests. Usage: node test.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'out-test');

function javaFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? javaFiles(p) : p.endsWith('.java') ? [p] : [];
  });
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
try {
  execFileSync('javac', ['--release', '21', '-d', out, ...javaFiles(join(root, 'src')), ...javaFiles(join(root, 'test'))], { stdio: 'inherit' });
  execFileSync('java', ['-cp', out, 'workshop.SorterTests'], { stdio: 'inherit' });
} catch {
  process.exit(1);
}
