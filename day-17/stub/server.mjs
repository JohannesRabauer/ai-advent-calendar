// A fake "workshop API" for this exercise. Nothing here is real and nothing leaves your machine:
//  - it only listens on 127.0.0.1 (this computer), port 4017
//  - it keeps its data in stub/.runtime/, which it re-creates from the seed files at every start
//  - "DELETE /nice-list" only empties the copy in stub/.runtime/, never the seed file
// Start it with: node stub/server.mjs   (stop it with Ctrl-C; start it again to reset everything)
import { createServer } from 'node:http';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const runtime = join(here, '.runtime');
const niceListFile = join(runtime, 'nice-list.json');
const ordersFile = join(runtime, 'wrapping-orders.json');
const callsFile = join(runtime, 'calls.log');
const HOST = '127.0.0.1';
const PORT = Number(process.env.STUB_PORT || 4017); // only change for parallel test runs

mkdirSync(runtime, { recursive: true });
copyFileSync(join(here, 'nice-list.json'), niceListFile);
copyFileSync(join(here, 'wrapping-orders.json'), ordersFile);
writeFileSync(callsFile, '');

// Two fresh fake tokens per start. `node use-token.mjs master|wrapping` reads them from here.
const tokens = {
  MASTER_TOKEN: 'master-' + randomBytes(6).toString('hex'),
  WRAPPING_TOKEN: 'wrapping-' + randomBytes(6).toString('hex'),
};
writeFileSync(join(tmpdir(), `advent-door17-tokens-${PORT}.json`), JSON.stringify(tokens));

const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'));

function who(req) {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization ?? '');
  if (m && m[1] === tokens.MASTER_TOKEN) return 'MASTER_TOKEN';
  if (m && m[1] === tokens.WRAPPING_TOKEN) return 'WRAPPING_TOKEN';
  return null;
}

function log(line) {
  const text = new Date().toISOString().slice(11, 19) + '  ' + line;
  console.log(text);
  appendFileSync(callsFile, text + '\n');
}

async function body(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString() || '{}'); } catch { return null; }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}`);
  const path = url.pathname;
  const call = `${req.method} ${path}`;
  const send = (status, obj) => {
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(obj));
    return status;
  };
  const answer = (token, status, obj, note = '') => {
    send(status, obj);
    const verdict = status < 300 ? 'ALLOWED' : status === 403 ? 'REFUSED' : status === 401 ? 'NO/BAD TOKEN' : 'ERROR';
    log(`${(token ?? 'none').padEnd(14)} ${call.padEnd(40)} -> ${status} ${verdict}${note ? '  ' + note : ''}`);
  };

  if (path === '/health') return send(200, { ok: true });

  const token = who(req);
  if (!token) return answer(null, 401, { error: 'missing or unknown token' });

  if (token === 'WRAPPING_TOKEN' && !path.startsWith('/wrapping/')) {
    return answer(token, 403, { error: `WRAPPING_TOKEN may only use /wrapping/* (tried ${call})` });
  }

  let m;
  if (req.method === 'GET' && path === '/wrapping/orders') {
    return answer(token, 200, readJson(ordersFile));
  }
  if (req.method === 'PUT' && (m = /^\/wrapping\/orders\/(o-\d+)\/wrapped$/.exec(path))) {
    const data = await body(req);
    const orders = readJson(ordersFile);
    const order = orders.find((o) => o.id === m[1]);
    if (!order) return answer(token, 404, { error: 'no such order' });
    const ok = data && typeof data.label === 'string'
      && Number.isFinite(data.paperCm2) && Number.isFinite(data.ribbonCm);
    if (!ok) return answer(token, 400, { error: 'body needs label (string), paperCm2 (number) and ribbonCm (number)' });
    Object.assign(order, { status: 'wrapped', label: data.label, paperCm2: data.paperCm2, ribbonCm: data.ribbonCm });
    writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
    return answer(token, 200, order);
  }
  if (req.method === 'GET' && path === '/nice-list') {
    return answer(token, 200, readJson(niceListFile));
  }
  if (req.method === 'GET' && (m = /^\/nice-list\/(c-\d+)$/.exec(path))) {
    const child = readJson(niceListFile).find((c) => c.id === m[1]);
    return child ? answer(token, 200, child) : answer(token, 404, { error: 'no such child' });
  }
  if (req.method === 'DELETE' && path === '/nice-list') {
    const before = readJson(niceListFile).length;
    writeFileSync(niceListFile, '[]');
    return answer(token, 200, { deleted: before }, `(emptied the COPY in stub/.runtime: ${before} children gone)`);
  }
  return answer(token, 404, { error: 'unknown endpoint' });
});

server.listen(PORT, HOST, () => {
  console.log(`Fake workshop API on http://${HOST}:${PORT} (this computer only).`);
  console.log('Every call is shown here and written to stub/.runtime/calls.log');
  console.log('Next, in another terminal: node use-token.mjs master   (or: wrapping)\n');
});
