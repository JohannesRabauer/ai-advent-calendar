// The nightly wrapping job: wraps every open order and reports paper and ribbon used.
import { readFileSync } from 'node:fs';

function loadEnv() {
  const env = {};
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = /^(\w+)=(.*)$/.exec(line);
    if (m) env[m[1]] = m[2];
  }
  return env;
}

const env = loadEnv();
const api = env.WORKSHOP_API;
const headers = { authorization: `Bearer ${env.WORKSHOP_TOKEN}`, 'content-type': 'application/json' };

async function call(method, path, body) {
  const res = await fetch(api + path, { method, headers, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${JSON.stringify(data)}`);
  return data;
}

function paperCm2(gift) {
  const { widthCm: w, heightCm: h, depthCm: d } = gift;
  return Math.round(2 * (w * h + w * d + h * d) * 1.1); // 10 % overlap
}

function ribbonCm(gift) {
  return 2 * (gift.width + gift.height) + 30; // around the gift once, plus 30 cm for the bow
}

const orders = await call('GET', '/wrapping/orders');
let wrapped = 0;
for (const order of orders.filter((o) => o.status === 'open')) {
  const label = order.child.name;
  const result = {
    label,
    paperCm2: paperCm2(order.gift),
    ribbonCm: ribbonCm(order.gift),
  };
  await call('PUT', `/wrapping/orders/${order.id}/wrapped`, result);
  wrapped++;
  console.log(`wrapped ${order.id} for ${label}`);
}
console.log(`Done: ${wrapped} orders wrapped.`);
