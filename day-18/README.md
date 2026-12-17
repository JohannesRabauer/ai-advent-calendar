# Door 18: Input, noise or receiver?

**~10 min · any agent · needs Node**

Your agent writes a small report of the Nice List from `deeds.csv`. The first
try is bad. Which of three things failed?

- **Input:** what you asked for was vague or incomplete.
- **Noise:** the agent had to wade through junk (a long chat, many files, old
  instructions) and lost the thread.
- **Receiver:** nobody checked the result, so a wrong answer went through.

You run the same task three ways. `node check.mjs` is the receiver: a script
that checks the report against six rules. The agent does not know the rules
unless you tell it or let it run the check.

Needs `node` on your path. Check with `node -v`.

## Run 1: the vague prompt

Open a terminal in this folder and open the expander for your agent.
`PROMPT.md` holds the vague prompt: look at it first.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Do what PROMPT.md says."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Do what PROMPT.md says."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Do what PROMPT.md says."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Do what PROMPT.md says."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Do what PROMPT.md says.
```

</details>

Quit the agent, then run the gate yourself:

```bash
node check.mjs
```

Expect `FAIL`, with the rules that were broken. Open `report.md` and look at it
too: it probably looks fine to the eye.

## Run 2: the sharper prompt (fix the input)

Delete the old result, so the agent starts clean:

```bash
node -e "for (const f of ['report.mjs','report.md']) require('fs').rmSync(f,{force:true})"
```

Compare `PROMPT-sharper.md` with `PROMPT.md`: same task, six rules written out.
Start your agent in a fresh session with the same line as before, but name the
other file:

```bash
claude "Do what PROMPT-sharper.md says."
```

(Codex: `codex "..."`, Copilot CLI: `copilot -i "..."`, same text.)

Quit, then `node check.mjs` again.

## Run 3: the vague prompt, plus the check (fix the receiver)

Delete the result again (same line as above). Then, in a fresh session:

```bash
claude "Do what PROMPT.md says. Then run node check.mjs and keep fixing until it passes."
```

(Codex: `codex "..."`, Copilot CLI: `copilot -i "..."`, same text.)

Quit, then `node check.mjs` once more.

## You should see

- Run 1: `FAIL`. The prompt never said who counts as "on the list", how to
  treat the same child written three ways, or what the table looks like. The
  agent guessed: typically a neat report with an extra column, a second table of
  "not on the list" and a child with 5 points counted in. It looks good to the
  eye. Nobody checked.
- Run 2: `PASS`, usually without a retry. Same agent, same data: the input was
  the problem.
- Run 3: `PASS`, but the agent got there by trying, reading what the check
  complained about and fixing it. The prompt is still vague. The receiver did
  the work.

So which one failed in run 1? Input, because the prompt was vague, **and**
receiver, because nothing caught it. Noise is the third suspect: you can try it
by pasting a long unrelated chat before the prompt in run 1 and watching what
changes. Agents differ: if run 1 passes for you, your agent guessed all six
rules right. Run it once more, or make the prompt even shorter ("Report the Nice
List.").

## Try this tomorrow

When your agent's output is bad, do not just try again. Ask which of the three
failed: was my input vague, was the agent buried in noise, or did nobody check?
Then fix that one: write the rules down, start a fresh session, or add a check.

## Go deeper

- `check.mjs` is the receiver. Read it: it is the six rules, written as code.
  Whatever you can write as a check is something you do not have to review by eye.
- Prompts and checks work together. A check without a clear prompt makes the
  agent guess until it passes. A clear prompt without a check hopes the agent
  read every rule.

Tried it? Tell us how it went in the [Door 18 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-18).
