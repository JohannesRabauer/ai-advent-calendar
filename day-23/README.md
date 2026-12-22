# Door 23: Arena: best of three

**~15 min · best on Claude Code (with the pstack plugin), other agents by hand · needs JDK 21, Node.js and git**

One function is missing from the gift sorter: `sortForSleighRoute`. `SPEC.md` describes seven sorting
rules that interact (overdue gifts, fragile gifts, weight classes, ids like `g2` and `g10`) and
a speed limit. Writing it in one go is easy to get slightly wrong. So you let three agents try, and
then take the best parts of each.

The judge is `node check.mjs`: 25 cases, and it says which ones fail. The agents are told not to
run it while they write. You run it afterwards, like Knecht Ruprecht.

## Setup

In a terminal, in this folder. Three lines, one command each:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m start
```

## 1. Three attempts, one result

<details>
<summary><b>Claude Code</b></summary>

Install the [pstack](https://github.com/cursor/plugins/tree/main/pstack) plugin (MIT) by Lauren Tan
at Cursor. It has an `arena` skill. Start `claude` in this folder and type these two lines inside
it, one after the other:

```text
/plugin marketplace add cursor/plugins
```

```text
/plugin install pstack@cursor-plugins
```

Restart `claude` (or run `/reload-plugins`), then start the arena. The attempts run on `haiku`, the
small model, so they are cheap and a bit different from each other. Your own model compares them
and merges:

```text
/pstack:arena write sortForSleighRoute from SPEC.md in three attempts, run the attempts on haiku, and combine the best parts.
```

It asks for permission a few times. Allow it. To remove the plugin later:
`claude plugin uninstall pstack@cursor-plugins`.

</details>

<details>
<summary><b>GitHub Copilot CLI and Codex</b></summary>

No plugin needed. Make three worktrees (three folders, each with its own branch):

```bash
git worktree add ../attempt-1 -b attempt-1
git worktree add ../attempt-2 -b attempt-2
git worktree add ../attempt-3 -b attempt-3
```

Run the same prompt in each folder, ideally with a small model if your agent lets you choose one
(Copilot: `--model`, Codex: `/model`):

```bash
cd ../attempt-1
copilot -i "Write sortForSleighRoute from SPEC.md. Compile it, then commit."
```

(`codex "..."` for Codex. Repeat in `../attempt-2` and `../attempt-3`.) Then, back in this folder,
ask for the merge:

```bash
copilot -i "Three attempts at sortForSleighRoute are on the branches attempt-1, attempt-2 and attempt-3. Compare them against SPEC.md, take the best parts of each into src/workshop/SleighRoute.java here, then run node check.mjs."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

Same by-hand route as Copilot. Make three worktrees (three folders, each with its own branch):

```bash
git worktree add ../attempt-1 -b attempt-1
git worktree add ../attempt-2 -b attempt-2
git worktree add ../attempt-3 -b attempt-3
```

Run the same prompt in each folder, ideally with a small model if your plan lets you choose one
(`bob -m <model>`):

```bash
cd ../attempt-1
bob -i "Write sortForSleighRoute from SPEC.md. Compile it, then commit."
```

Repeat in `../attempt-2` and `../attempt-3`. Then, back in this folder, ask for the merge:

```bash
bob -i "Three attempts at sortForSleighRoute are on the branches attempt-1, attempt-2 and attempt-3. Compare them against SPEC.md, take the best parts of each into src/workshop/SleighRoute.java here, then run node check.mjs."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Do the three worktrees from the other expander, send the attempt prompt in each, and send the
merge prompt in the main folder.

</details>

The arena takes 3 to 4 minutes.

## 2. Let the check decide

In this folder:

```bash
node check.mjs
```

You should see `25 of 25 cases pass`. Now see what each attempt got on its own. Ask your agent (Claude
Code: in the same session, or `claude --continue`):

```text
Where are the three attempts? Copy each one's SleighRoute.java into a temporary copy of this folder and run node check.mjs there. Show me a table: attempt, cases passed. Do not change the merged result.
```

(Copilot and Codex: the attempts are on the branches, `git show attempt-1:src/workshop/SleighRoute.java`.)

## You should see

- Three attempts that each pass most cases but not all: in our runs 22 to 24 of 25. Every attempt
  missed something, usually in rule 7: ids without a number go after all ids with a number, and
  numbers have no size limit.
- A comparison that says what each attempt did better, which one is the base, and what was grafted in.
- A merged result that passes 25 of 25. It beats every single attempt.

If your three attempts all pass 25, the spec was clear enough for your model, and that is good news
too: three independent attempts agree. Ask for a lazier spec next time (delete rule 7 from `SPEC.md`
and run again).

## Try this tomorrow

Next time you have a piece you can't get right in one go, do not iterate on one attempt. Ask for three,
write down what you will judge them by, and ask for the best parts of each.

## Go deeper

- [pstack](https://github.com/cursor/plugins/tree/main/pstack): the `arena` skill is in
  `skills/arena/SKILL.md`. Read it, it is short: frame, fan out, cross-judge, pick, graft, verify.
- The default arena uses two big models and a judge from another model family. In Claude Code the judge
  is skipped when no such model is available, and it says so in its note.

Tried it? Tell us how it went in the [Door 23 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-23).

pstack is MIT licensed (Lauren Tan, Cursor).
