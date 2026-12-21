# Door 22: Subagents and model per task

**~15 min · best on Claude Code, works on Copilot CLI · needs JDK 21 and Node.js**

`TASKS.md` has five tasks: four small ones and one hard one. Two helpers wait in `.claude/agents/`:

- `quick-wichtel` runs on a small, cheap model (`haiku`).
- `strong-wichtel` runs on a strong model (`sonnet`).

You hand the small tasks to the quick one and the hard one to the strong one, and then you look
at who did what and what it cost. Both models come with a normal paid Claude plan. You don't need
Opus or any extra.

## Setup

In a terminal, in this folder. Three lines, one command each. Git gives you the reset button between
the rounds:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m start
```

## 1. The right Wichtel for each job

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Do TASKS.md. Give the easy tasks to quick-wichtel and the hard one to strong-wichtel."
```

When it is done, ask for the receipt. This reads the session files Claude Code keeps on your disk
and prints one line per agent, with model, time and tokens:

```bash
node who.mjs
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

The same two helpers are in `.github/agents/` (Copilot also reads `.claude/agents/`). The model
names there, `claude-haiku-4.5` and `claude-sonnet-5.5`, must be models your plan offers. Run `/model`
in Copilot to see yours, and change the `model:` line in both files if you have to.

```bash
copilot -i "Do TASKS.md. Give the easy tasks to quick-wichtel and the hard one to strong-wichtel."
```

Copilot prints a line each time it starts a helper, with the model in it, for example
`Quick-wichtel (model: claude-haiku-4.5)`.

</details>

<details>
<summary><b>IBM Bob</b></summary>

This door does not work in IBM Bob. The comparison needs two helpers that each run on a different
model, and the Bob documentation describes no way to define a subagent with its own model. Use
Claude Code or GitHub Copilot CLI for this one.

</details>

<details>
<summary><b>Codex</b></summary>

Codex has custom agents too: `.codex/agents/quick-wichtel.toml` and `strong-wichtel.toml`. They have
no model set yet, because model names change. Open `/model` in Codex, pick a small and a strong one,
and remove the `#` in front of the `model` line in each file. Then:

```bash
codex "Do TASKS.md. Give the easy tasks to quick-wichtel and the hard one to strong-wichtel."
```

We could not test this one.

</details>

<details>
<summary><b>Any other agent</b></summary>

If your agent can start subagents with their own model, define a cheap one and a strong one the same
way and send:

```text
Do TASKS.md. Give the easy tasks to quick-wichtel and the hard one to strong-wichtel.
```

If it can't, send the five tasks one by one and switch the model yourself before task 5.

</details>

All five checks pass: `node check.mjs` prints `PASS` five times. That takes about a minute and a half.

Look at the `who.mjs` table (or Copilot's lines). The four small tasks went to the cheap model, the
hard one to the strong model, and the main agent only handed out the work. Every task passes, so the
cheap model did not make the result worse.

## 2. The same job on the strong model only

Reset, and give every task to the strong helper:

```bash
git reset --hard -q
git clean -fdq src
```

```bash
claude "Do TASKS.md. Give every task to strong-wichtel."
```

(Copilot: `copilot -i "..."` with the same text.) Run `node who.mjs` again.

All five pass again. Compare the two tables. The split job read and wrote fewer tokens on the strong
model, and the rest went to a model that costs a fraction per token. In our runs the split job cost
about 30 to 47 percent less than the all-strong one (Claude Code's own cost figure, list prices). It was not faster: the strong run starts five helpers, one per task,
and they work at the same time. The one quick helper does its four tasks one after another.
Cheaper, not quicker.

## 3. What if the hard task goes to the quick one?

Reset again and try the other way round:

```bash
git reset --hard -q
git clean -fdq src
```

```bash
claude "Do task 5 of TASKS.md. Give it to quick-wichtel."
```

Run `node who.mjs` and look at the numbers for the helper. In our run the small model got there too,
but it took 88 seconds where the strong one took 26 to 46, and it wrote about 9,000 tokens where
the strong one wrote 2,300 to 3,700. It might not get there at all on your run: `node check.mjs 5` tells
you. A cheap model on a hard problem is slower, and it can still be wrong.

## You should see

- Four tasks done by the quick helper on the small model, one by the strong helper, all five checks
  passing.
- The receipt: who did what, on which model, in how long.
- The easy tasks did not need the expensive model.

If the main agent did a task itself instead of handing it over, tell it: "Use the helpers, do not do
the tasks yourself."

## Try this tomorrow

Next time you queue a few jobs, sort them first: small and clear ones to a cheap model, the one that
needs thinking to your strongest. Write the two helpers once as files and keep them in the project.

## Go deeper

- [Claude Code subagents](https://code.claude.com/docs/en/sub-agents): the file format, the `model`
  field (`haiku`, `sonnet`, `opus`, `fable`, `inherit`) and where transcripts are kept.
- [Copilot CLI custom agents](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli)
  and [Codex subagents](https://developers.openai.com/codex/subagents).
- Want the strongest model for the hard one? Put `model: opus` into `.claude/agents/strong-wichtel.md`
  if your plan has it.

Tried it? Tell us how it went in the [Door 22 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-22).
