// Did the agent use Vaadin's Breadcrumbs component, and does the app compile?
// Run in the door folder: node .check/check.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

function files(dir) {
  return readdirSync(dir).flatMap(n => {
    const p = `${dir}/${n}`;
    return statSync(p).isDirectory() ? files(p) : p.endsWith('.java') ? [p] : [];
  });
}
const src = files('src/main/java').map(f => ({ f, t: readFileSync(f, 'utf8') }));
const all = src.map(s => s.t).join('\n');

const win = process.platform === 'win32';
const r = spawnSync(win ? `"${process.cwd()}\\mvnw.cmd"` : './mvnw', ['-q', '-B', '-ntp', 'compile'], { encoding: 'utf8', shell: win });
const compiled = r.status === 0;
const err = (r.stdout + r.stderr).split('\n').filter(l => /ERROR.*\.java|cannot find symbol|package .* does not exist/.test(l)).slice(0, 3);

const realTrail = /import com\.vaadin\.flow\.component\.breadcrumbs\.Breadcrumbs;/.test(all)
  && /new Breadcrumbs\(/.test(all) && /BreadcrumbsItem/.test(all);
// ROUTER is the default mode: the trail builds itself from the route hierarchy, and
// adding items by hand then throws IllegalStateException when the page opens.
const routerMisuse = [...all.matchAll(/(\w+)\s*=\s*new Breadcrumbs\(\s*(?:Breadcrumbs\.Mode\.ROUTER)?\s*\)/g)]
  .some(m => new RegExp('\\b' + m[1] + '\\.(add|addComponentAsFirst|addComponentAtIndex|replace)\\(').test(all))
  || /new Breadcrumbs\(\s*(?:Breadcrumbs\.Mode\.ROUTER)?\s*\)\s*\.add/.test(all);
const invented = [...all.matchAll(/import (com\.vaadin\.[\w.]*[Bb]read[Cc]rumb[\w.]*);/g)].map(m => m[1])
  .filter(i => !/\.breadcrumbs\.(Breadcrumbs|BreadcrumbsItem|BreadcrumbsVariant)$/.test(i));
const handMade = !realTrail && /(Anchor|RouterLink|Span)[^;\n]*"(Home|Gifts)"/.test(all);

console.log(`compiles:                    ${compiled ? 'yes' : 'NO'}`);
if (!compiled) err.forEach(l => console.log(`   ${l.trim()}`));
console.log(`uses the Breadcrumbs component: ${realTrail ? 'yes' : 'NO'}`);
if (realTrail) console.log(`works when the page opens:   ${routerMisuse ? 'NO: items added by hand in ROUTER mode, Vaadin throws IllegalStateException' : 'yes (as far as a source check can tell)'}`);
if (invented.length) console.log(`invented classes:            ${invented.join(', ')}`);
if (handMade) console.log('trail drawn by hand:         yes (links and text, no Breadcrumbs component)');
const ok = compiled && realTrail && !routerMisuse;
console.log(ok ? '\nRight: the real API, used the way Vaadin intends.' : '\nNot right: see the lines above.');
process.exit(ok ? 0 : 1);
