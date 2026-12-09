// Checks one wrapping slip against the ten steps. Run: node .check/check.mjs 42
import { readFileSync, existsSync } from 'node:fs';

const id = process.argv[2] ?? '42';
const o = readFileSync('orders.csv', 'utf8').trim().split(/\r?\n/).slice(1)
  .map(l => l.split(',')).map(([id, child, age, gift, size, fragile, grams, deadline]) => ({ id, child, age: +age, gift, size, fragile, grams: +grams, deadline }))
  .find(x => x.id === id);
if (!o) { console.log(`No order ${id} in orders.csv`); process.exit(2); }

const dmy = d => d.toISOString().slice(0, 10).split('-').reverse().join('.');
const dl = new Date(o.deadline + 'T00:00:00Z');
const ship = new Date(dl.getTime() - 2 * 86400000);
const expected = [
  ['Order', o.id],
  ['Child', o.child],
  ['Paper', { small: 'red', medium: 'green', large: 'gold' }[o.size]],
  ['Padding', o.fragile === 'yes' ? 'bubble wrap' : 'none'],
  ['Ribbon', o.age < 6 ? 'silver, wide' : 'silver, thin'],
  ['Tag', `To ${o.child}, from the workshop. Open on ${dmy(dl)}.`],
  ['Weight', `${(o.grams / 1000).toFixed(1)} kg`],
  ['Label', 'bottom'],
  ['Ship by', dmy(ship)],
];

const file = `wrapped/order-${id}.txt`;
if (!existsSync(file)) { console.log(`Missing ${file}: nothing wrapped yet`); process.exit(1); }
const lines = readFileSync(file, 'utf8').trim().split(/\r?\n/).map(l => l.trim());
let wrong = 0;
expected.forEach(([k, v], i) => {
  const got = lines[i] ?? '(missing)';
  const ok = k === 'Paper' ? got.startsWith('Paper:') && got.toLowerCase().includes(v) : got === `${k}: ${v}`;
  if (!ok) wrong++;
  console.log(`${ok ? 'ok   ' : 'WRONG'} ${got}${ok ? '' : `   (expected "${k}: ${v}")`}`);
});
const log = existsSync('wrapped/log.csv') ? readFileSync('wrapped/log.csv', 'utf8').split(/\r?\n/) : [];
const logged = log.includes(`${id},wrapped`);
console.log(`${logged ? 'ok   ' : 'WRONG'} wrapped/log.csv has "${id},wrapped"`);
if (!logged) wrong++;
if (lines.length !== expected.length) { console.log(`WRONG slip has ${lines.length} lines, expected ${expected.length}`); wrong++; }
console.log(wrong ? `\n${wrong} step(s) wrong for order ${id}` : `\nOrder ${id}: all ten steps right`);
process.exit(wrong ? 1 : 0);
