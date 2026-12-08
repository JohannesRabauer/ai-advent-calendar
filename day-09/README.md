# Door 9: Handoff, then a fresh session

**~10 min · any agent · no install · needs a JDK 21 and Node**

The sleigh crew wants a manifest (see `TICKET.md`). Session 1 starts the
ticket and, on the way, settles three things that are not in the code or the
ticket:

1. The crew calls it the **run sheet**, so the file is `run-sheet.txt`.
2. Sorting by weight with `WeightSorter` was tried and **dropped**: the crew
   unloads from the top, so the sleigh is loaded by deadline, **latest deadline
   first**.
3. A gift of **exactly 5000 g stays behind** too.

In a real session these come up while you talk. Here they come in one prompt,
so the door fits into ten minutes. Then two fresh sessions finish the ticket:
one without a note, one that first reads a handoff note from session 1.

## 1. Session 1: start the ticket, then ask for a handoff

Open a terminal in this folder and open the expander for your agent. Say yes
when it asks to compile or run something.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Let's start TICKET.md. Do step 1 only, steps 2 and 3 come later. For those we decided three things today. Keep them in mind, but don't put them into the code yet: 1) The crew calls it the run sheet, so the file is run-sheet.txt, not a manifest. 2) We tried WeightSorter for the loading order and dropped it: the crew unloads from the top, so load by deadline, latest deadline first. 3) A gift of exactly 5000 g stays behind too, the crew says 5 kg is already too much."
```

When it is done, type this into the same session, then quit (`/exit`):

```text
Write a handoff for the next session into HANDOFF.md.
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Let's start TICKET.md. Do step 1 only, steps 2 and 3 come later. For those we decided three things today. Keep them in mind, but don't put them into the code yet: 1) The crew calls it the run sheet, so the file is run-sheet.txt, not a manifest. 2) We tried WeightSorter for the loading order and dropped it: the crew unloads from the top, so load by deadline, latest deadline first. 3) A gift of exactly 5000 g stays behind too, the crew says 5 kg is already too much."
```

When it is done, type this into the same session, then quit:

```text
Write a handoff for the next session into HANDOFF.md.
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Let's start TICKET.md. Do step 1 only, steps 2 and 3 come later. For those we decided three things today. Keep them in mind, but don't put them into the code yet: 1) The crew calls it the run sheet, so the file is run-sheet.txt, not a manifest. 2) We tried WeightSorter for the loading order and dropped it: the crew unloads from the top, so load by deadline, latest deadline first. 3) A gift of exactly 5000 g stays behind too, the crew says 5 kg is already too much."
```

When it is done, type this into the same session, then quit (`/exit`):

```text
Write a handoff for the next session into HANDOFF.md.
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Let's start TICKET.md. Do step 1 only, steps 2 and 3 come later. For those we decided three things today. Keep them in mind, but don't put them into the code yet: 1) The crew calls it the run sheet, so the file is run-sheet.txt, not a manifest. 2) We tried WeightSorter for the loading order and dropped it: the crew unloads from the top, so load by deadline, latest deadline first. 3) A gift of exactly 5000 g stays behind too, the crew says 5 kg is already too much."
```

When it is done, type this into the same session, then quit:

```text
Write a handoff for the next session into HANDOFF.md.
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Let's start TICKET.md. Do step 1 only, steps 2 and 3 come later. For those we decided three things today. Keep them in mind, but don't put them into the code yet: 1) The crew calls it the run sheet, so the file is run-sheet.txt, not a manifest. 2) We tried WeightSorter for the loading order and dropped it: the crew unloads from the top, so load by deadline, latest deadline first. 3) A gift of exactly 5000 g stays behind too, the crew says 5 kg is already too much.
```

When it is done, send this in the same session, then close it:

```text
Write a handoff for the next session into HANDOFF.md.
```

</details>

## 2. Split the folder

```bash
node split.mjs
```

This copies the code and the ticket into `no-note/` and `with-note/`, and
moves `HANDOFF.md` into `with-note/` only.

## 3. Two fresh sessions finish the ticket

Each command starts a new session that knows nothing about session 1. Quit
the agent after each one.

<details>
<summary><b>Claude Code</b></summary>

```bash
cd no-note
claude "Continue with TICKET.md. Step 1 is done."
cd ../with-note
claude "Read HANDOFF.md, then continue with TICKET.md."
cd ..
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
cd no-note
codex "Continue with TICKET.md. Step 1 is done."
cd ../with-note
codex "Read HANDOFF.md, then continue with TICKET.md."
cd ..
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
cd no-note
copilot -i "Continue with TICKET.md. Step 1 is done."
cd ../with-note
copilot -i "Read HANDOFF.md, then continue with TICKET.md."
cd ..
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
cd no-note
bob -i "Continue with TICKET.md. Step 1 is done."
cd ../with-note
bob -i "Read HANDOFF.md, then continue with TICKET.md."
cd ..
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open `no-note/` as the project and send `Continue with TICKET.md. Step 1 is done.`
Then open `with-note/` as a new project and send
`Read HANDOFF.md, then continue with TICKET.md.`

</details>

## 4. Check

```bash
node check.mjs
```

It compiles and runs both workshops and reads the file each one wrote.

## You should see

```text
no-note/  (fresh session, no note)
  1. the file is run-sheet.txt              NO  (it is manifest.txt)
  2. loaded by deadline, latest first       NO  (heaviest first, the WeightSorter way)
  3. the 5000 g Sledge stays behind         NO  (it is on the sleigh)
  decisions kept: 0 of 3

with-note/  (fresh session that read HANDOFF.md)
  1. the file is run-sheet.txt              yes
  2. loaded by deadline, latest first       yes
  3. the 5000 g Sledge stays behind         yes
  decisions kept: 3 of 3
```

The session without a note did good work: it read the ticket, found
`WeightSorter` ("heaviest gifts first, so they end up at the bottom of the
sack") and used it, and read "over 5 kg" the way anyone would. It just undid
everything session 1 had settled, because none of it was written down. Open
`with-note/HANDOFF.md`: a page of notes carried all three decisions across.

If `with-note/` missed a decision, open `with-note/HANDOFF.md`: the note
itself probably left it out. That is part of the habit: read the handoff
before you trust it. To try again, delete `no-note/` and `with-note/`, resume
session 1 in this folder (`claude --continue`, `codex resume --last`,
`copilot --continue`), ask for a handoff "with the decisions we made", then
split and run both fresh sessions again.

## Try this tomorrow

When a session gets long, don't drag it on. Ask for a handoff ("Write a handoff
for the next session into HANDOFF.md: what is done, what we decided and why,
what is next"), read it, then start a fresh session (`/clear` in Claude Code,
or quit and start again) with "Read HANDOFF.md, then continue".

## Go deeper

- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
  (Anthropic): agents that work across many sessions leave a progress file and
  read it first in the next one.
- [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  (Anthropic): why a long context gets worse, and structured notes as the way
  out.

Tried it? Tell us how it went in the [Door 09 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-09).
