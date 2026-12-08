// Copies the state after session 1 into two folders for the fresh sessions:
//   no-note/    the code and the ticket, nothing else
//   with-note/  the same, plus the HANDOFF.md that session 1 wrote
// Run it from this folder after session 1: node split.mjs
import { cpSync, existsSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs';

const COPY = ['AGENTS.md', 'CLAUDE.md', 'TICKET.md', 'src'];

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`]);
}

// Some agents put the note next to the code instead of into this folder.
const handoff = ['HANDOFF.md', ...files('src')].find(f => /(^|\/)handoff\.md$/i.test(f) && existsSync(f));
if (!handoff) {
  console.log('No HANDOFF.md here yet. Ask session 1 to write one first:');
  console.log('  "Write a handoff for the next session into HANDOFF.md."');
  process.exit(1);
}
for (const dir of ['no-note', 'with-note']) {
  if (existsSync(dir)) {
    console.log(`${dir}/ exists already. Delete no-note/ and with-note/ to split again.`);
    process.exit(1);
  }
}

for (const dir of ['no-note', 'with-note']) {
  for (const f of COPY) cpSync(f, `${dir}/${f}`, { recursive: true });
  if (handoff !== 'HANDOFF.md') rmSync(`${dir}/${handoff}`);
}
renameSync(handoff, 'with-note/HANDOFF.md');

// Did session 1 already write the decisions into the code? Then the fresh
// session without a note could find them there.
const code = files('src').filter(f => f.endsWith('.java')).map(f => readFileSync(f, 'utf8')).join('\n');
if (/run-?sheet|runsheet|latest deadline|stays behind/i.test(code)) {
  console.log('Note: session 1 already wrote some of the decisions into the code.');
  console.log('The session without a note may find them there, so the difference can be smaller.\n');
}

console.log('no-note/    the code and TICKET.md after session 1');
console.log(`with-note/  the same, plus HANDOFF.md (moved here from ${handoff === 'HANDOFF.md' ? 'this folder' : handoff})`);
console.log('\nNow start a fresh session in each folder (see README.md), then run: node check.mjs');
