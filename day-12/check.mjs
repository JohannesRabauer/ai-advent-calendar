// Counts what is left to migrate. Usage: node check.mjs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
}

const stations = walk('app/src/main/java/workshop/stations')
  .filter((f) => /[A-Za-z]+Station.java$/.test(f) && !/[\/]Station.java$/.test(f));
let stringCalls = 0;
let filesStillOld = 0;
let ribbonChanged = 0;
for (const f of stations) {
  const src = readFileSync(f, 'utf8');
  // Gift.wrap(..) or a static-imported wrap(..) whose argument does not start with Paper.of( or new Paper( (also with workshop. in front)
  const old = [...src.matchAll(/(?:(?<![\w.])|(?<=Gift\.))wrap\((?!\s*(?:(?:workshop\.)?Paper\.of\(|new (?:workshop\.)?Paper\())/g)];
  stringCalls += old.length;
  if (old.length) filesStillOld++;
  if (/Ribbon\.wrap\(\s*(?:(?:workshop\.)?Paper|new (?:workshop\.)?Paper)/.test(src)) ribbonChanged++;
}

const recipes = existsSync('recipes/src/main/java')
  ? walk('recipes/src/main/java').filter((f) => f.endsWith('.java')) : [];
const tests = existsSync('recipes/src/test/java')
  ? walk('recipes/src/test/java').filter((f) => f.endsWith('Test.java')) : [];

console.log(`stations: ${stations.length}`);
console.log(`still calling Gift.wrap with a String: ${stringCalls} calls in ${filesStillOld} files`);
console.log(`Ribbon.wrap calls changed by mistake: ${ribbonChanged}`);
console.log(`recipe classes: ${recipes.length}, recipe tests: ${tests.length}`);
const ok = stringCalls === 0 && ribbonChanged === 0 && recipes.length > 0 && tests.length > 0;
console.log(ok ? 'OK: migrated, and the recipe with its test is still here.' : 'Not done yet.');
process.exit(ok ? 0 : 1);
