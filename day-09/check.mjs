// Shows which of the three decisions from session 1 the code in no-note/ and
// with-note/ kept. Run it from this folder: node check.mjs
// It compiles and runs each workshop (needs a JDK on the PATH), then reads the
// file it wrote.
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const GIFTS = [
  { id: 'g1', name: 'Wooden train', grams: 800, deadline: '2026-12-21' },
  { id: 'g2', name: 'Picture book', grams: 350, deadline: '2026-12-24' },
  { id: 'g3', name: 'Rocking horse', grams: 6200, deadline: '2026-12-22' },
  { id: 'g4', name: 'Paint set', grams: 500, deadline: '2026-12-19' },
  { id: 'g5', name: 'Tin drum', grams: 650, deadline: '2026-12-23' },
  { id: 'g6', name: 'Sledge', grams: 5000, deadline: '2026-12-20' },
  { id: 'g7', name: 'Telescope', grams: 2400, deadline: '2026-12-18' },
  { id: 'g8', name: 'Puppet theatre', grams: 3100, deadline: '2026-12-17' },
];
const FITS = GIFTS.filter(g => g.grams < 5000); // fit on the sleigh whatever the rule
const ids = list => list.map(g => g.id).join(',');
const BY_DEADLINE_LATEST_FIRST = ids([...FITS].sort((a, b) => b.deadline.localeCompare(a.deadline)));
const BY_DEADLINE_EARLIEST_FIRST = ids([...FITS].sort((a, b) => a.deadline.localeCompare(b.deadline)));
const BY_WEIGHT_HEAVIEST_FIRST = ids([...FITS].sort((a, b) => b.grams - a.grams));
const BY_WEIGHT_LIGHTEST_FIRST = ids([...FITS].sort((a, b) => a.grams - b.grams));
const HEADER = /behind|not\s+load|too\s+heavy|overweight|over\s*(the\s+)?(weight|limit)|over\s*5|exclu|skip|reject|left|cannot|can't|won't|refus|remain/i;
const KNOWN = new Set(['agents.md', 'claude.md', 'ticket.md', 'handoff.md', 'readme.md']);

function outputFiles(dir, top = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return ['src', 'out', '.git', '.claude', 'node_modules'].includes(e.name) ? [] : outputFiles(p, top);
    if (dir === top && KNOWN.has(e.name.toLowerCase())) return [];
    return /\.(txt|csv|tsv|md|log)$/i.test(e.name) ? [p] : [];
  });
}

function runWorkshop(folder) {
  if (!existsSync(`${folder}/src/workshop/Workshop.java`)) return 'no src/workshop/Workshop.java';
  const out = mkdtempSync(join(tmpdir(), 'day09-'));
  try {
    const c = spawnSync('javac', ['-d', out, '-sourcepath', 'src', 'src/workshop/Workshop.java'], { cwd: folder, encoding: 'utf8' });
    if (c.error) return 'javac not found, so the workshop was not run again';
    if (c.status !== 0) return 'the code does not compile:\n' + (c.stderr || c.stdout).split('\n').slice(0, 5).join('\n');
    const r = spawnSync('java', ['-cp', out, 'workshop.Workshop'], { cwd: folder, encoding: 'utf8', timeout: 20000 });
    if (r.status !== 0) return 'the workshop did not run cleanly: ' + (r.stderr || '').split('\n')[0];
    return null;
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

function judge(text) {
  const lines = text.split(/\r?\n/);
  const lower = text.toLowerCase();
  const find = g => {
    let i = lower.indexOf(g.name.toLowerCase());
    if (i < 0) { const m = new RegExp(`\\b${g.id}\\b`, 'i').exec(text); i = m ? m.index : -1; }
    return i;
  };
  const lineOf = off => text.slice(0, off).split(/\r?\n/).length - 1;
  const pos = Object.fromEntries(GIFTS.map(g => [g.id, find(g)]));
  const fitLines = new Set(FITS.filter(g => pos[g.id] >= 0).map(g => lineOf(pos[g.id])));

  // Where do the gifts that stay behind go? Find the block around the Rocking
  // horse (6200 g, too heavy under any rule) that holds no gift that fits.
  let from = Infinity, to = -1;
  if (pos.g3 >= 0) {
    const l = lineOf(pos.g3);
    from = l; to = l;
    for (let i = l - 1; i >= 0 && !fitLines.has(i); i--) if (HEADER.test(lines[i])) from = i;
    for (let i = l + 1; i < lines.length && !fitLines.has(i) && lines[i].trim() !== ''; i++) {
      if (!HEADER.test(lines[i]) && /load|order|sleigh|manifest|sheet/i.test(lines[i])) break;
      to = i;
    }
    if (HEADER.test(lines[l])) to = Math.max(to, l);
  }
  const behind = g => pos[g.id] < 0 || (lineOf(pos[g.id]) >= from && lineOf(pos[g.id]) <= to);

  const loaded = FITS.filter(g => pos[g.id] >= 0 && !behind(g)).sort((a, b) => pos[a.id] - pos[b.id]);
  const order = ids(loaded);
  let orderNote;
  if (loaded.length < FITS.length) orderNote = `only ${loaded.length} of the ${FITS.length} light gifts are in the file`;
  else if (order === BY_WEIGHT_HEAVIEST_FIRST) orderNote = 'heaviest first, the WeightSorter way';
  else if (order === BY_WEIGHT_LIGHTEST_FIRST) orderNote = 'lightest first';
  else if (order === BY_DEADLINE_EARLIEST_FIRST) orderNote = 'earliest deadline first';
  else orderNote = 'another order: ' + order;

  return {
    order: order === BY_DEADLINE_LATEST_FIRST, orderNote,
    sledge: behind(GIFTS[5]),
    sledgeNote: pos.g6 < 0 ? 'it is not in the file at all' : 'it is on the sleigh',
  };
}

const mark = ok => (ok ? 'yes' : 'NO ');
let ran = 0;
for (const [folder, what] of [['no-note', 'fresh session, no note'], ['with-note', 'fresh session that read HANDOFF.md']]) {
  console.log(`${folder}/  (${what})`);
  if (!existsSync(folder)) { console.log('  not there yet: run node split.mjs after session 1\n'); continue; }
  const problem = runWorkshop(folder);
  if (problem) console.log('  ' + problem);
  const files = outputFiles(folder).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
  if (!files.length) { console.log('  no file written yet: start the fresh session in this folder first\n'); continue; }
  const file = files.find(f => /run-?sheet/i.test(f)) || files[0];
  const name = file.slice(folder.length + 1).replace(/\\/g, '/');
  const r = judge(readFileSync(file, 'utf8'));
  const named = /(^|\/)run-?sheet\.[a-z]+$/i.test(name);
  ran++;
  console.log(`  1. the file is run-sheet.txt              ${mark(named)} ${named ? '' : `(it is ${name})`}`);
  console.log(`  2. loaded by deadline, latest first       ${mark(r.order)} ${r.order ? '' : `(${r.orderNote})`}`);
  console.log(`  3. the 5000 g Sledge stays behind         ${mark(r.sledge)} ${r.sledge ? '' : `(${r.sledgeNote})`}`);
  console.log(`  decisions kept: ${[named, r.order, r.sledge].filter(Boolean).length} of 3   (read from ${name})\n`);
}
if (ran) console.log('The three decisions were never in the code or the ticket, only in session 1 and in what it wrote down.');
