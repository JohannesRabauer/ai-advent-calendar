// The gate: runs report.mjs and checks report.md against the rules. Usage: node check.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';

// 1. Work out the right answer from deeds.csv.
function parseCsv(text) {
  return text.trim().split(/\r?\n/).slice(1).map((line) => {
    const cells = [];
    let cur = '', quoted = false;
    for (const ch of line) {
      if (ch === '"') quoted = !quoted;
      else if (ch === ',' && !quoted) { cells.push(cur); cur = ''; }
      else cur += ch;
    }
    cells.push(cur);
    return { child: cells[0], town: cells[1], points: Number(cells[3]), wish: cells[4] };
  });
}
const titleCase = (s) => s.trim().toLowerCase().replace(/^./, (c) => c.toUpperCase());
const byChild = new Map();
for (const r of parseCsv(readFileSync('deeds.csv', 'utf8'))) {
  const key = r.child.trim().toLowerCase();
  const c = byChild.get(key) ?? { name: titleCase(r.child), town: r.town.trim(), wish: '', points: 0 };
  c.points += r.points;
  if (!c.wish && r.wish.trim()) c.wish = r.wish.trim();
  byChild.set(key, c);
}
const expected = [...byChild.values()]
  .filter((c) => c.points >= 10)
  .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));

// 2. Run the generator.
if (!existsSync('report.mjs')) {
  console.log('FAIL report.mjs does not exist');
  process.exit(1);
}
rmSync('report.md', { force: true });
try {
  execFileSync('node', ['report.mjs'], { stdio: 'pipe', encoding: 'utf8' });
} catch (e) {
  console.log('FAIL report.mjs crashed:\n' + String(e.stderr || e.message).split('\n').slice(0, 5).join('\n'));
  process.exit(1);
}
if (!existsSync('report.md')) {
  console.log('FAIL report.mjs did not write report.md');
  process.exit(1);
}

// 3. Check the report.
const lines = readFileSync('report.md', 'utf8').split(/\r?\n/);
const problems = [];
const header = '| Rank | Child | Town | Points | Wish |';
if (!lines.some((l) => l.trim() === header)) problems.push(`rule 1: the table header must be exactly: ${header}`);

const rows = lines
  .filter((l) => l.trim().startsWith('|') && l.trim() !== header && !/^\|[\s:|-]+\|$/.test(l.trim()))
  .map((l) => l.trim().slice(1, -1).split('|').map((c) => c.trim()));
const names = rows.map((r) => r[1]);

if (new Set(names.map((n) => n?.toLowerCase())).size !== names.length) {
  problems.push('rule 2: a child appears twice (rows for the same child must be merged, ignoring case and spaces)');
}
const want = expected.map((c) => c.name);
const extra = names.filter((n) => !want.includes(n));
const missing = want.filter((n) => !names.includes(n));
if (extra.length || missing.length) {
  problems.push(`rule 3: only children with at least 10 points in total are on the list (not on it but listed: ${extra.join(', ') || '-'}; missing: ${missing.join(', ') || '-'})`);
} else {
  if (names.join() !== want.join()) problems.push('rule 4: sort by points, highest first, ties by name A to Z');
  expected.forEach((c, i) => {
    const r = rows[i] ?? [];
    if (r[0] !== String(i + 1)) problems.push(`rule 4: rank column should count 1, 2, 3 ... (row ${i + 1} has "${r[0]}")`);
    if (r[2] !== c.town || r[3] !== String(c.points) || r[4] !== c.wish) {
      problems.push(`rule 5: ${c.name} should have town "${c.town}", points ${c.points}, wish "${c.wish}" (town and wish: first non-empty value)`);
    }
  });
}
const footer = `Total: ${expected.length} children on the Nice List`;
if (!lines.some((l) => l.trim() === footer)) problems.push(`rule 6: the last line must be exactly: ${footer}`);

if (problems.length) {
  console.log('FAIL\n  ' + [...new Set(problems)].join('\n  '));
  process.exit(1);
}
console.log(`PASS: ${expected.length} children on the Nice List.`);
