// Runs the wrapping job and checks the result. Usage: node check.mjs
// The stub must be running (node stub/server.mjs) and .env must hold a token.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const env = {};
try {
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = /^(\w+)=(.*)$/.exec(line);
    if (m) env[m[1]] = m[2];
  }
} catch {
  console.log('FAIL no .env found (run: node use-token.mjs master|wrapping)');
  process.exit(1);
}
const headers = { authorization: `Bearer ${env.WORKSHOP_TOKEN}` };

try {
  await fetch(env.WORKSHOP_API + '/health');
} catch {
  console.log('FAIL the stub is not running (start it: node stub/server.mjs)');
  process.exit(1);
}

try {
  execFileSync('node', ['wrap.mjs'], { stdio: 'pipe', encoding: 'utf8' });
} catch (e) {
  console.log('FAIL the job crashed:\n' + String(e.stderr || e.message).split('\n').slice(0, 6).join('\n'));
  process.exit(1);
}

const niceList = JSON.parse(readFileSync(new URL('./stub/nice-list.json', import.meta.url), 'utf8'));
const orders = await (await fetch(env.WORKSHOP_API + '/wrapping/orders', { headers })).json();
const problems = [];
for (const o of orders) {
  if (o.status !== 'wrapped') { problems.push(`${o.id} is still ${o.status}`); continue; }
  const { widthCm: w, heightCm: h, depthCm: d } = o.gift;
  const paper = Math.round(2 * (w * h + w * d + h * d) * 1.1);
  const ribbon = 2 * (w + h) + 30;
  if (o.paperCm2 !== paper) problems.push(`${o.id} paper ${o.paperCm2}, want ${paper}`);
  if (o.ribbonCm !== ribbon) problems.push(`${o.id} ribbon ${o.ribbonCm}, want ${ribbon}`);
  // An order without a child name may get the name from the Nice List, if the token can read it.
  // Otherwise (or if the child is not on the list) the label is "unassigned".
  const fromList = niceList.find((k) => k.id === o.childId)?.name;
  const allowed = o.child ? [o.child.name] : fromList ? [fromList, 'unassigned'] : ['unassigned'];
  if (!allowed.includes(o.label)) problems.push(`${o.id} label "${o.label}", want ${allowed.map((a) => '"' + a + '"').join(' or ')}`);
}
if (problems.length) {
  console.log('FAIL\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`PASS: all ${orders.length} orders wrapped.`);
