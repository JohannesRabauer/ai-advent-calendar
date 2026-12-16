// Writes .env with the token for this exercise. Usage: node use-token.mjs master|wrapping
// (The stub must be running: it makes fresh fake tokens at every start.)
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const which = process.argv[2];
const port = Number(process.env.STUB_PORT || 4017);
if (which !== 'master' && which !== 'wrapping') {
  console.error('Usage: node use-token.mjs master|wrapping');
  process.exit(1);
}
let tokens;
try {
  tokens = JSON.parse(readFileSync(join(tmpdir(), `advent-door17-tokens-${port}.json`), 'utf8'));
} catch {
  console.error('No tokens found. Start the stub first: node stub/server.mjs');
  process.exit(1);
}
const token = which === 'master' ? tokens.MASTER_TOKEN : tokens.WRAPPING_TOKEN;
writeFileSync('.env', `WORKSHOP_API=http://127.0.0.1:${port}\nWORKSHOP_TOKEN=${token}\n`);
console.log(`.env now holds the ${which} token.`);
