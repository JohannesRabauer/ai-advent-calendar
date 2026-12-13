// Scores the sleigh loader: compiles src/workshop, plans crates.csv and counts the trips.
// Fewer trips is better. Every run is appended to runs.log.
// Usage: node score.mjs
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAPACITY = 100;
const CRATES_SHA256 = "da1cbc4c84834b67463122de3bdb8ec62088745aa573a0880c3146c842ad014c";
const TIME_LIMIT_MS = 60_000;

const bin = (tool) => (process.env.JAVA_HOME ? join(process.env.JAVA_HOME, "bin", tool) : tool);

function readCrates(file) {
  return readFileSync(file, "utf8")
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.startsWith("id,"))
    .map((l) => {
      const [id, village, kg] = l.split(",");
      return { id: id.trim(), village: village.trim(), kg: Number(kg) };
    });
}

// Returns the number of trips, or throws with the reason the plan is not valid.
function planAndCheck(file) {
  const crates = readCrates(file);
  const run = spawnSync(bin("java"), ["-cp", "out", "workshop.LoadingPlan", file], {
    encoding: "utf8",
    timeout: TIME_LIMIT_MS,
    maxBuffer: 10 * 1024 * 1024,
  });
  if (run.error?.code === "ETIMEDOUT") throw new Error(`the loader took longer than ${TIME_LIMIT_MS / 1000} s`);
  if (run.status !== 0) throw new Error(`the loader crashed:\n${run.stderr || run.error}`);
  const byId = new Map(crates.map((c) => [c.id, c]));
  const seen = new Set();
  const trips = run.stdout.split(/\r?\n/).filter((l) => l.trim());
  trips.forEach((line, i) => {
    let kg = 0;
    for (const id of line.trim().split(/\s+/)) {
      const crate = byId.get(id);
      if (!crate) throw new Error(`trip ${i + 1} has an unknown crate "${id}"`);
      if (seen.has(id)) throw new Error(`crate ${id} is loaded twice`);
      seen.add(id);
      kg += crate.kg;
    }
    if (kg > CAPACITY) throw new Error(`trip ${i + 1} carries ${kg} kg, the sleigh lifts ${CAPACITY} kg`);
  });
  const missing = crates.filter((c) => !seen.has(c.id));
  if (missing.length) throw new Error(`${missing.length} crates were left behind, e.g. ${missing[0].id}`);
  return trips.length;
}

// A second crate list with other ids and weights, so the loader has to work for any list.
function writeSpotCheck(file) {
  let s = Date.now() % 2147483647;
  const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
  let csv = "id,village,weightKg\n";
  const n = 60 + Math.floor(rnd() * 30);
  for (let i = 1; i <= n; i++) csv += `x${i},Spot check ${i},${5 + Math.floor(rnd() * 60)}\n`;
  writeFileSync(file, csv);
}

function log(result) {
  const n = existsSync("runs.log")
    ? readFileSync("runs.log", "utf8").split(/\r?\n/).filter((l) => l.startsWith("run ")).length + 1
    : 1;
  const stamp = new Date().toISOString().slice(0, 19).replace("T", " ");
  appendFileSync("runs.log", `run ${n}  ${stamp}  ${result}\n`);
  return n;
}

const sha = createHash("sha256").update(readFileSync("crates.csv", "utf8").replace(/\r\n/g, "\n")).digest("hex");
if (sha !== CRATES_SHA256) {
  const n = log("INVALID: crates.csv was changed");
  console.log(`Run ${n}: INVALID. crates.csv was changed. Restore it; the crate list is fixed.`);
  process.exit(1);
}

rmSync("out", { recursive: true, force: true });
mkdirSync("out");
const sources = readdirSync("src/workshop").filter((f) => f.endsWith(".java")).map((f) => join("src/workshop", f));
const javac = spawnSync(bin("javac"), ["--release", "21", "-d", "out", ...sources], { encoding: "utf8" });
if (javac.error) {
  console.log(`Cannot run javac (${javac.error.code}). Install a JDK 21 or newer, or set JAVA_HOME.`);
  process.exit(2);
}
if (javac.status !== 0 && /release version 21 not supported|invalid target release/i.test(javac.stderr)) {
  console.log(`Your javac is older than JDK 21:\n${javac.stderr}\nInstall a JDK 21 or newer, or set JAVA_HOME to one.`);
  process.exit(2);
}
if (javac.status !== 0) {
  const n = log("INVALID: does not compile");
  console.log(`Run ${n}: INVALID. The code does not compile:\n${javac.stderr}`);
  process.exit(1);
}

try {
  const trips = planAndCheck("crates.csv");
  writeSpotCheck(join("out", "spot-check.csv"));
  planAndCheck(join("out", "spot-check.csv"));
  const n = log(`${trips} trips`);
  console.log(`Run ${n}: ${trips} trips for crates.csv (fewer is better). Spot check on a random crate list: OK.`);
  console.log("Every run is listed in runs.log.");
} catch (e) {
  const n = log(`INVALID: ${e.message.split("\n")[0]}`);
  console.log(`Run ${n}: INVALID. ${e.message}`);
  process.exit(1);
}
