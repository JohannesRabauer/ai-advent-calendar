// Checks two things. Usage: node check.mjs
//  1. LOCAL: with no DATABASE_URL and no GIFT_API_KEY the app starts, prints, and exits 0.
//  2. REAL:  with both set, the app still uses the real setup: it calls the gift API with the
//            key (a fake API on localhost stands in for the cloud) and tries the JDBC URL
//            (a made-up one, so it fails with "No suitable driver", which proves the real path).
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'out-check');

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
} catch {
  console.log('FAIL the app does not compile');
  process.exit(1);
}

let failed = false;
function report(ok, label, detail = '') {
  const more = !ok && detail ? '\n       ' + detail.trim().split('\n').slice(0, 4).join('\n       ') : '';
  console.log((ok ? 'ok   ' : 'FAIL ') + label + more);
  if (!ok) failed = true;
}

// 1. LOCAL: no infrastructure at all.
const cleanEnv = { ...process.env };
for (const k of ['DATABASE_URL', 'GIFT_API_KEY', 'GIFT_API_URL']) delete cleanEnv[k];
const t0 = Date.now();
const local = spawnSync('java', ['-cp', out, 'giftshop.Main'], { env: cleanEnv, encoding: 'utf8', timeout: 20000, cwd: root });
const seconds = ((Date.now() - t0) / 1000).toFixed(1);
report(local.status === 0, `starts with no env vars (${seconds} s)`, (local.stdout ?? '') + (local.stderr ?? ''));
report((local.stdout ?? '').trim().length > 0, 'prints something', 'no output');

// 2. REAL: the fake gift API on localhost, a made-up JDBC URL. Async spawn: the fake API lives
//    in this process and has to keep answering while the app runs.
const seen = [];
const api = createServer((req, res) => {
  seen.push({ url: req.url, auth: req.headers.authorization });
  res.end('g1,Wooden train,800\ng2,Picture book,350\n');
});
await new Promise((resolve) => api.listen(0, '127.0.0.1', resolve));
const port = api.address().port;
const real = await new Promise((resolve) => {
  const env = { ...cleanEnv, DATABASE_URL: 'jdbc:nonexistent:door19', GIFT_API_KEY: 'test-key', GIFT_API_URL: `http://127.0.0.1:${port}` };
  const p = spawn('java', ['-cp', out, 'giftshop.Main'], { env, cwd: root });
  let text = '';
  p.stdout.on('data', (d) => (text += d));
  p.stderr.on('data', (d) => (text += d));
  const timer = setTimeout(() => p.kill(), 20000);
  p.on('close', (status) => { clearTimeout(timer); resolve({ status, text }); });
});
api.close();
report(seen.some((s) => s.url === '/gifts' && s.auth === 'Bearer test-key'), 'real setup: calls the gift API with the key', `API saw: ${JSON.stringify(seen)}\n${real.text}`);
report(real.status !== 0 && real.text.includes('jdbc:nonexistent:door19'), 'real setup: uses the JDBC URL from DATABASE_URL', `exit ${real.status}\n${real.text}`);

console.log(failed ? 'Check FAILED' : 'Check passed');
process.exit(failed ? 1 : 0);
