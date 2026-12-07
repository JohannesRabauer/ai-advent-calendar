// Counts flawed gift tags in tags/. Run it from the door folder: node .check/check.mjs
import { readFileSync, existsSync } from 'node:fs';

const orders = readFileSync('orders.csv', 'utf8').trim().split(/\r?\n/).slice(1)
  .map(line => { const [id, child, gift, date] = line.split(','); return { id, child, gift, date }; });

let flawed = 0, missing = 0;
const reasons = { greeting: 0, date: 0, 'sign-off': 0, gift: 0 };
for (const o of orders) {
  const file = `tags/tag-${o.id.padStart(2, '0')}.txt`;
  if (!existsSync(file)) { missing++; continue; }
  const text = readFileSync(file, 'utf8');
  const bad = [];
  if (!text.startsWith(`Merry Christmas, ${o.child}!`)) bad.push('greeting');
  if (!text.includes(o.date)) bad.push('date');
  if (!/^From the Wichtel Workshop\s*$/m.test(text)) bad.push('sign-off');
  if (!text.toLowerCase().includes(o.gift.replace(/^an? /, '').toLowerCase())) bad.push('gift');
  if (bad.length) { flawed++; bad.forEach(b => reasons[b]++); console.log(`${file}: wrong ${bad.join(', ')}`); }
}
const total = orders.length;
console.log(`\n${total - missing} of ${total} tags written (${missing} missing)`);
console.log(`FLAWED TAGS: ${flawed}`);
console.log(`  wrong date format: ${reasons.date}, misspelled sign-off: ${reasons['sign-off']}, wrong greeting: ${reasons.greeting}, wrong gift: ${reasons.gift}`);
