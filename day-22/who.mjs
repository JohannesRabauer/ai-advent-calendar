// Shows who did what in your last Claude Code session in this folder: the main agent and every
// helper it started, with model, time and tokens. It only reads the session files Claude Code
// keeps in ~/.claude/projects. Run it after the agent is done:  node who.mjs
// Another session? node who.mjs <session-id>
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const configDir = process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude');
const projectDir = join(configDir, 'projects', process.cwd().replace(/[^A-Za-z0-9]/g, '-'));
if (!existsSync(projectDir)) {
  console.log(`No Claude Code session found for this folder (looked in ${projectDir}).`);
  console.log('This script only reads Claude Code sessions. Other agents show their own usage.');
  process.exit(0);
}

let session = process.argv[2];
if (!session) {
  const sessions = readdirSync(projectDir)
    .filter((f) => f.endsWith('.jsonl'))
    .map((f) => ({ id: f.replace(/\.jsonl$/, ''), time: statSync(join(projectDir, f)).mtimeMs }))
    .sort((a, b) => b.time - a.time);
  session = sessions[0]?.id;
}
if (!session) {
  console.log('No session found yet. Run your agent first.');
  process.exit(0);
}

function summarize(file) {
  const messages = new Map();
  let first = Infinity;
  let last = 0;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const row = JSON.parse(line);
    const time = Date.parse(row.timestamp ?? '');
    if (time) {
      first = Math.min(first, time);
      last = Math.max(last, time);
    }
    const message = row.message;
    if (row.type === 'assistant' && message?.usage && message.model && !message.model.startsWith('<')) {
      messages.set(message.id ?? row.uuid, message);
    }
  }
  const models = new Set();
  let input = 0;
  let output = 0;
  for (const message of messages.values()) {
    models.add(message.model);
    const u = message.usage;
    input += (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0);
    output += u.output_tokens ?? 0;
  }
  return { models: [...models].join(', '), seconds: Math.round((last - first) / 1000), input, output, calls: messages.size };
}

const rows = [];
const main = summarize(join(projectDir, `${session}.jsonl`));
rows.push({ who: 'main agent', task: '(you talk to this one)', ...main });

const subDir = join(projectDir, session, 'subagents');
if (existsSync(subDir)) {
  for (const file of readdirSync(subDir).filter((f) => f.endsWith('.jsonl'))) {
    const metaFile = join(subDir, file.replace(/\.jsonl$/, '.meta.json'));
    const meta = existsSync(metaFile) ? JSON.parse(readFileSync(metaFile, 'utf8')) : {};
    rows.push({ who: meta.agentType ?? 'helper', task: meta.description ?? file, ...summarize(join(subDir, file)) });
  }
}

const fmt = (n) => n.toLocaleString('en-US');
const pad = (text, width) => String(text).padEnd(width);
console.log(`Session ${session}\n`);
console.log(`${pad('who', 16)}${pad('task', 30)}${pad('model', 28)}${pad('seconds', 9)}${pad('calls', 7)}${pad('tokens read', 13)}tokens written`);
for (const r of rows) {
  console.log(`${pad(r.who, 16)}${pad(r.task.slice(0, 28), 30)}${pad(r.models, 28)}${pad(r.seconds, 9)}${pad(r.calls, 7)}${pad(fmt(r.input), 13)}${fmt(r.output)}`);
}
console.log('\n"tokens read" includes the cached context a model reads again on every call.');
