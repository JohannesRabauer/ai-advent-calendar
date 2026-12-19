# Door 20: Explain it back

**~8 min · Claude Code, Codex, GitHub Copilot CLI, IBM Bob · no install**

The coding agent has opened a change: it packs the gifts into sacks for the
sleigh. `PR.md` describes it, `change.diff` is the change itself, and `src/`
is the code before it. The description says it's tested and ready to merge.

Before you merge, the agent quizzes you: three questions a reviewer must be
able to answer. The folder comes with a small skill called `explain-it-back`
(in `.claude/skills`, `.agents/skills` and `.bob/skills`, nothing to install).

## 1. Review it the usual way

Take two minutes. Read `PR.md`, then `change.diff` (about 85 lines, most of
it a new class). Decide: would you merge it? Note your answer.

## 2. Let the agent quiz you

Open a terminal in this folder and open the expander for your agent.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/explain-it-back change.diff"
```

On Windows in Git Bash, a leading `/` is turned into a file path. If the agent
says it got `C:/Program Files/Git/explain-it-back`, run the command in
PowerShell, or put `MSYS_NO_PATHCONV=1` in front of it.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the explain-it-back skill on change.diff. Ask me one question at a time."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the explain-it-back skill on change.diff. Ask me one question at a time."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Use the explain-it-back skill on change.diff. Ask me one question at a time."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project, make sure it reads `.agents/skills` (or copy
`explain-it-back/SKILL.md` to where it looks for skills) and send:

```text
Use the explain-it-back skill on change.diff. Ask me one question at a time.
```

</details>

Answer each question in your own words, without opening the files again. The
agent grades your answer, shows the lines, and only then asks the next one.

## 3. What you should see (read this after the quiz)

Three questions: what behaviour changed, one concrete edge case, and what
could break. You can probably explain the new sack packing. One question
aims at the part the description calls "just tidied": `Sleigh.loadKg`.

Before the change it rounded up: 300.1 kg counted as 301 kg, and the sleigh
stayed on the ground. Now it rounds to the nearest kilogram, so 300.4 kg counts
as 300 and the sleigh takes off overloaded. The Javadoc right above it still
says "rounded up". The sample output in `PR.md` is the same before and after,
because 6.5 kg rounds to 7 either way. So "it compiles, the output is the same,
the description says no behaviour change" was all true, and the change still
breaks the load limit.

At the end you get a score out of 3 and "ready to merge?". If you said "merge"
in step 1 and the quiz says "not yet", that gap is today's lesson: looking fine
is not the same as understanding it.

Spotted the rounding in step 1? Good, that is the habit. Answer the other
questions anyway. Sometimes one of them is about the new sack packing: what
happens to a single gift heavier than 5 kg? (It gets a sack of its own, over
the limit. The description doesn't say that either.)

The questions differ from run to run; sometimes all three circle around
`loadKg`. If none of them touched `loadKg`, say: "Ask me what changed in
existing code, not in the new class."

## Try this tomorrow

Don't merge what you can't explain. When your agent says a change is done, run
the quiz on it before you commit: copy `.claude/skills/explain-it-back` (and
`.agents/skills/explain-it-back`) into your project and run
`/explain-it-back` with nothing after it. It quizzes you on your uncommitted
`git diff`.

## Go deeper

- The skill is one short file: read `.agents/skills/explain-it-back/SKILL.md`.
  The line that does the work is "Do not trust the description": the agent
  compares what the change claims with what the code now does.
- Want to see it for yourself? Needs a JDK 21 and git. Run the workshop:

  ```bash
  javac -d out -sourcepath src src/workshop/Workshop.java
  java -cp out workshop.Workshop
  ```

  Then merge the change with `git apply change.diff` and run both lines
  again: same load line. Now make the Tin drum 550 g in `Workshop.java`
  (6.4 kg in total) and run again: the load drops from 7 kg to 6 kg, where the
  old code said 7.

Tried it? Tell us how it went in the [Door 20 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-20).
