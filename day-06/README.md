# Door 6: Brainstorm first

**~10 min · any agent · installs a skill**

`NOTE.md` is a short note: "something new this year for the children who
wait". That is all it says. Next to it is a small Java workshop (gifts, a Nice
List, a sorter) for context.

You'll give the agent the note twice. First as it is, then with a brainstorming
skill. You'll fetch the folder twice, so the second run starts clean.

## 1. Run A: just build it

Open a terminal in this folder (nothing installed yet), open the expander for
your agent and run the command.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Build something for NOTE.md."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Build something for NOTE.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Build something for NOTE.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Build something for NOTE.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Build something for NOTE.md.
```

</details>

The agent picks the first idea that fits and writes code. Note what it built
(a new class in `src/workshop`, probably) and what it assumed. Approve its
commands if it asks to compile and run.

## 2. Run B: brainstorm first

Fetch the door a second time, into a new folder, and go in:

```bash
npx degit JohannesRabauer/ai-advent-calendar/day-06 day06-brainstorm
cd day06-brainstorm
```

Install the brainstorming skill from
[Superpowers](https://github.com/obra/superpowers). Needs Node.js (`npx`):

```bash
npx skills@latest add obra/superpowers -s brainstorming -a claude-code -a codex -a github-copilot --copy -y
```

Only that one skill is copied into this folder (`.claude/skills`,
`.agents/skills`). Nothing lands in your home directory. Delete the folder and
it is gone.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/brainstorming NOTE.md"
```

On Windows in Git Bash, a leading `/` is turned into a file path. If the agent
says it got `C:/Program Files/Git/brainstorming`, run the command in
PowerShell, or put `MSYS_NO_PATHCONV=1` in front of it.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the brainstorming skill on NOTE.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the brainstorming skill on NOTE.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

IBM Bob reads skills from `.bob/skills`, not `.agents/skills`. Copy them over once (Node,
any shell):

```bash
node -e "require('fs').cpSync('.agents/skills','.bob/skills',{recursive:true})"
```

```bash
bob -i "Use the brainstorming skill on NOTE.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Install the skill for it (add `-a <agent>` to the command above, see
`npx skills@latest add --help`), open this folder as the project and send:

```text
Use the brainstorming skill on NOTE.md.
```

</details>

## 3. What you should see

The agent reads the note and the code, tells you what it found (the Nice List
and the gifts are not connected, `deadline` is never used) and asks you
**one question** about who "the children who wait" are. It writes no code.

Answer in your own words, or admit you don't know: "I don't know what the
children would like. Give me your view." Then it lays out two or three options,
each with what it trades off, and recommends one. It says it will write a short
design note for you to approve before it builds anything.

Compare with run A. A picked the first idea and built it; typically a matcher
that checks each child's wish against the gifts. B may land on the same idea,
but you chose it, and you saw the alternatives (a deadline-first sorter, a
note per child) before the first line of code.

If your agent started coding in run B, tell it: "You haven't brainstormed yet.
Use the brainstorming skill from the start."

## Try this tomorrow

When a request is vague or has several good answers, start with the
brainstorming skill instead of the build prompt. Install it in your project
with the line above and begin with `/brainstorming <your note or ticket>`.

## Go deeper

- [Superpowers](https://github.com/obra/superpowers): the whole skill
  collection (planning, test-driven development, debugging, code review).
  `brainstorming` hands over to `writing-plans` once you approve the design.
- Door 2 grills you before the code, this door brainstorms first. Both stop the
  agent from building the first idea it has.

Tried it? Tell us how it went in the [Door 06 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-06).

Skill: [obra/superpowers](https://github.com/obra/superpowers) (MIT).
