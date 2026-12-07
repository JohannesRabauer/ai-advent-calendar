# Door 8: Show one example

**~5 min · any agent · no install**

Forty children ordered a gift. Each one needs a tag. Somebody left one old tag as
an example: `examples/tag-07.txt`. You'll ask the agent to write all forty "like
the example", count what is wrong, fix the example and run it again.

## 1. Let the agent write the tags

Open a terminal in this folder, open the expander for your agent and run the
command. The agent writes `tags/tag-01.txt` to `tags/tag-40.txt`. If it asks to
run a script, say yes.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Write a gift tag for every order in orders.csv, like examples/tag-07.txt."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Write a gift tag for every order in orders.csv, like examples/tag-07.txt."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Write a gift tag for every order in orders.csv, like examples/tag-07.txt."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Write a gift tag for every order in orders.csv, like examples/tag-07.txt."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Write a gift tag for every order in orders.csv, like examples/tag-07.txt.
```

</details>

## 2. Count the flawed tags

Quit the agent. Then, in this folder:

```bash
node .check/check.mjs
```

The check knows what a right tag looks like: `Merry Christmas, <child>!`, the
open date written like in `orders.csv` (`2026-12-20`), and the sign-off
`From the Wichtel Workshop`. It is in a hidden folder on purpose: an agent that
reads the checker fixes the example's flaws on its own.

Now look at `examples/tag-07.txt` again. Read it slowly.

## 3. Fix the example, run again

Open `examples/tag-07.txt` and change two things:

- `12/20/2026` becomes `2026-12-20`
- `Wichtl` becomes `Wichtel`

Delete the `tags` folder, start a fresh agent session and send the same prompt
as in step 1. Then run `node .check/check.mjs` again.

## You should see

Step 2: `FLAWED TAGS: 40`. All forty tags have the wrong date format and the
misspelled sign-off, because the example had them. The agent did not invent the
flaws, it copied them. The agent may tell you the spelling or the date looks odd;
it still copied them, because you said "like the example".

Step 3: `FLAWED TAGS: 0`. You changed two words in one file, not a paragraph of
rules, and all forty are right.

Obvious typos are different: when we tried `Merry Chrismas` in the example,
current agents fixed it on their own and said so. What they copy is what looks
like a choice: a date format, a spelling of a name they can't know.

If your agent got a flaw right first time, run it again in a fresh session, or
look at the example for another thing that looks like a choice.

## Try this tomorrow

Before you give an agent an example to copy, read the example as if it were a
rule. Everything in it is one: the format, the wording, the mistakes. Fix the
example first, then ask for the copies.

## Go deeper

- When you want the same result for a rule you can't show with one example, a
  check like `.check/check.mjs` is the next step: an agent that can run it
  corrects itself.
- The check is a plain Node script, about 25 lines. Read it, and change what a
  right tag looks like.

Tried it? Tell us how it went in the [Door 08 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-08).
