# Door 24: The mini factory

**~40 min · Claude Code (best), Copilot CLI, IBM Bob · needs JDK 21, Node.js · installs skills**

`TICKET.md` is two lines: "the workshop rings a bell at 18:00 on the 24th". Next to it is a
small Java workshop with a Maven build and three code checkers (Checkstyle, PMD, SpotBugs) that
fail the build on any finding.

You'll send **one prompt**. A skill called `factory` then runs the whole line on its own: it
grills the ticket, writes a short spec and a plan, writes the tests first, implements, lets a
fresh reviewer read the change, and runs the gates. It is the last door because it chains the
habits of the earlier ones. Open `.agents/skills/factory/SKILL.md` and read it: it is one page,
and it is the lesson.

## Setup

Needs a JDK 21 and Node.js (`npx`). The Maven Wrapper is in the folder. In a terminal, in this
folder, one command each:

```bash
git init
```

```bash
npx skills@latest add mattpocock/skills -s grill-with-docs -s grilling -s domain-modeling -a claude-code -a codex -a github-copilot --copy -y
```

```bash
npx skills@latest add obra/superpowers -s test-driven-development -a claude-code -a codex -a github-copilot --copy -y
```

```bash
node hooks/enable.mjs
```

```bash
git add .
```

```bash
git commit -m start
```

The first two installs copy skills into this folder only (`.claude/skills`, `.agents/skills`).
Nothing lands in your home directory. The third line switches on the gate guard from door 20:
a hook that stops the agent from suppressing a warning or editing the gate setup. Git gives the
factory somewhere to commit after each stage, so `git log` shows the order of the work.

## Run the factory

Open the expander for your agent.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/factory TICKET.md"
```

On Windows, start it from PowerShell. In Git Bash a leading `/` is turned into a file path, and the
usual fix (`MSYS_NO_PATHCONV=1`) also breaks `./mvnw` for the agent. In Git Bash you can send
`claude "Use the factory skill on TICKET.md."` instead.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the factory skill on TICKET.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the factory skill on TICKET.md."
```

Copilot asks once whether you trust this folder. Say yes, or the hook does not run.

</details>

<details>
<summary><b>IBM Bob</b></summary>

Bob loads this folder's hooks only if you trust the folder: say yes if it asks, or start it with
`bob --trust -i "..."`. Settings has a Hooks tab that lists them.

```bash
bob -i "Use the factory skill on TICKET.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Install the skills for it (add `-a <agent>` to the commands above, see
`npx skills@latest add --help`), open this folder as the project and send:

```text
Use the factory skill on TICKET.md.
```

</details>

### The questions

The first stage is the grill from door 2. The agent asks about the ticket in rounds (18:00 in
which time zone? what does "rings" mean in a program? what if the gifts are not loaded yet?),
and gives its own recommended answer to each. Answer in your own words, or just say "yes" to
accept its answers. When the questions are done, you can lean back.

Impatient, or running this in a script? Tell it to answer for you:

```bash
claude "/factory TICKET.md. Use your recommendations, do not wait for me."
```

(Codex and Copilot: the same sentence after "Use the factory skill on TICKET.md.") Or put your
own answers in a file called `ANSWERS.md` before you start; the factory uses it and takes its own
recommendation only where the file says nothing. Either way it writes every question with the
answer it took into `DECISIONS.md`, so you can read what was decided for you.

## You should see

One prompt, no more input after the grill, and these things at the end:

- `GLOSSARY.md` and `DECISIONS.md` (the grill), `SPEC.md`, `plan.md`.
- A test file in `src/test/java/workshop` that was written before the code. Check the order:

  ```bash
  git log --oneline --stat
  ```

  The `tests (red)` commit has only test files. The `implementation` commit comes after it.
- A review stage: the agent says what the fresh reviewer found and what it changed because of it.
- The gates are green, with no suppressions:

  ```bash
  ./mvnw verify
  git grep -n -E "Suppress|NOPMD" src
  ```

  The second command prints nothing.
- The bell. Run the workshop:

  ```bash
  java -cp target/classes workshop.Workshop
  ```

  The last line of the output is the bell.

A run takes 5 to 15 minutes (the first Maven run also downloads the checkers). The details
differ from run to run: the wording of the bell, how the clock is faked, how many findings the
reviewer has. The line of work is the same. If a stage is missing (no review, no commits), tell
the agent "you skipped stage N of the factory skill" and it continues.

## Try this tomorrow

You do not need a factory. Take the one stage you skip most often (tests first, a fresh
reviewer, gates) and put it into a skill of your own, a few lines long. A skill can call other
skills: that is all this factory is. Start with `.agents/skills/factory/SKILL.md` as a template.

## Go deeper

- [mattpocock/skills](https://github.com/mattpocock/skills) (MIT): the grilling skills of door 2.
- [obra/superpowers](https://github.com/obra/superpowers) (MIT): the test-driven-development
  skill, and many more (planning, debugging, code review).
- Door 15 for reading a whole change before the details, door 20 for the gates and the guard.

Tried it? Tell us how it went in the [Door 24 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-24).

Skills: mattpocock/skills (MIT), obra/superpowers (MIT). Checkers: Checkstyle (LGPL), PMD (BSD),
SpotBugs (LGPL), downloaded by Maven when you run the build.
