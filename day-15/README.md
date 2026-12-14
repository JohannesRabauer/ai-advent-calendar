# Door 15: Review the whole change

**~8 min · any agent · needs git and a JDK (the agent may compile, it does not have to)**

A teammate sent you a change to the gift sorter: sleigh runs, a manifest, a
shipping fee split. It is in `CHANGE.patch`. Three bugs are hidden in it. You'll
ask your agent to review the same change twice, with two different prompts, in
two fresh sessions. Then you compare what each one found.

The three bugs are only bugs because of what the change is *for*. The reason is
written at the top of `CHANGE.patch`, the way a commit message or a PR
description would be.

## 1. Get the folder and apply the change

The change is applied as uncommitted work, so `git diff` shows it. You need git
(`npx degit` strips the `.git` folder, so we start one):

```bash
npx degit JohannesRabauer/ai-advent-calendar/day-15 day15
```

```bash
cd day15
```

```bash
git init
```

```bash
git add .
```

```bash
git apply CHANGE.patch
```

```bash
git add -N .
```

The last line makes the new files show up in `git diff`.

## 2. Review it line by line

Open the expander for your agent and run the command. Read what it reports,
and note which of the three bugs it found, then quit.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Review this diff line by line (git diff). Do not edit any files."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Review this diff line by line (git diff). Do not edit any files."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Review this diff line by line (git diff). Do not edit any files."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Review this diff line by line (git diff). Do not edit any files."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Review this diff line by line (git diff). Do not edit any files.
```

</details>

You get a long list: unused methods, locale-dependent `toUpperCase()`, mixed
line endings, a note that there are no tests. Some of it is useful. Look at which
real bugs are in it.

## 3. Review it again, the whole change first

Start a **fresh session** (quit the agent first, a session that has already
reviewed it remembers its answer):

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Read the whole change first, including its description in CHANGE.patch: say what it is for and where it is risky. Then review those places. Do not edit any files."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Read the whole change first, including its description in CHANGE.patch: say what it is for and where it is risky. Then review those places. Do not edit any files."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Read the whole change first, including its description in CHANGE.patch: say what it is for and where it is risky. Then review those places. Do not edit any files."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Read the whole change first, including its description in CHANGE.patch: say what it is for and where it is risky. Then review those places. Do not edit any files."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Send in a fresh session:

```text
Read the whole change first, including its description in CHANGE.patch: say what it is for and where it is risky. Then review those places. Do not edit any files.
```

</details>

## You should see

This answer starts with what the change is for, then checks the places where
the code meets the rules in the description, and reports the bugs with the rule
each one breaks. The three bugs:

1. **A gift due on the run day is dropped** (`RunCalendar`): `isAfter` where the
   rule says the deadline day still counts. The demo run silently loses the
   Paint set.
2. **An unnamed gift crashes the manifest** (`Manifest`): `GiftCsv` stores a
   blank name as `null`, and `gift.name().toUpperCase()` throws. The rule says
   such a gift prints as `(unnamed)`.
3. **The leftover cents go to the wrong gift** (`ShippingSplit`): the shares add
   up to the fee, so a sum check passes, but the rule says the heaviest gift pays
   the cents, not the last one in the list.

The line-by-line review sees the code as it is. In our seven Claude Code runs it
found the first bug every time (the sample data shows it). It found the second
in two of the seven runs, when it happened to open `GiftCsv`, and it never called
the third one a bug: "the last gift gets the leftover cents" looks like a fair
design choice until you know the rule. The whole-change-first review found all
three in all seven runs, each with the rule it breaks. On Copilot CLI it was
two of three against three of three. If your first answer already found all
three, your agent probably opened `CHANGE.patch` on its own, which is the habit
this door teaches.

Nothing is committed and no file was changed. If you want to start over,
delete the folder and fetch it again.

## Try this tomorrow

Before you ask an agent to review a change, ask it to read the whole change and
say what it is for. Put the reason into the prompt, a commit message or a PR
description: the bugs that matter most are the ones where the code does exactly
what it says and the rule says something else.

## Go deeper

- A pre-written review routine: the Superpowers skills `requesting-code-review` and
  `receiving-code-review` ([obra/superpowers](https://github.com/obra/superpowers),
  install instructions for Claude Code, Codex and Copilot CLI are in its README).
- Add the three missing tests yourself (a gift due on the run day, a gift without
  a name, a fee split with leftover cents), then ask the agent to fix the bugs.
  The tests are the real review.

Tried it? Tell us how it went in the [Door 15 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-15).
