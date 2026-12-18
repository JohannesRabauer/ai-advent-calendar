// Compiles the app and starts it. Usage: node start.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'out');

function javaFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? javaFiles(p) : p.endsWith('.java') ? [p] : [];
  });
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
try {
  execFileSync('javac', ['--release', '21', '-d', out, ...javaFiles(join(root, 'src'))], { stdio: 'inherit' });
  execFileSync('java', ['-cp', out, 'giftshop.Main'], { stdio: 'inherit', cwd: root });
} catch {
  process.exit(1);
}
