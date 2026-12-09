# Door 10: Write your own skill

**~8 min · any agent · no install**

Wrapping a gift is the same ten steps every time. They are in `WRAPPING.md`, and
today somebody pastes them into the chat for every order. You'll let the agent turn
them into a skill of three sentences, throw the original away, and wrap an order
with one short line.

## Where the skill must go

Agents read skills from different folders:

| Agent | Skill folder |
|---|---|
| Claude Code | `.claude/skills/wrap-gift/SKILL.md` |
| Codex, GitHub Copilot CLI | `.agents/skills/wrap-gift/SKILL.md` |
| IBM Bob | `.bob/skills/wrap-gift/SKILL.md` |

Claude Code does **not** read `.agents/skills`, so its prompt names the other
folder. Claude Code asks before it writes into `.claude`: say yes.

## 1. Make the skill

Open a terminal in this folder, open the expander for your agent and run the
command. Then quit the agent.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Turn WRAPPING.md into a skill called wrap-gift, at most three sentences, in .claude/skills/wrap-gift/SKILL.md."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Turn WRAPPING.md into a skill called wrap-gift, at most three sentences, in .agents/skills/wrap-gift/SKILL.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Turn WRAPPING.md into a skill called wrap-gift, at most three sentences, in .agents/skills/wrap-gift/SKILL.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Turn WRAPPING.md into a skill called wrap-gift, at most three sentences, in .bob/skills/wrap-gift/SKILL.md. The file starts with front matter holding a name and a description line."
```

Bob ignores a skill that has no `description` line, so the prompt asks for one.

</details>

<details>
<summary><b>Any other agent</b></summary>

Check which folder it reads skills from, and send:

```text
Turn WRAPPING.md into a skill called wrap-gift, at most three sentences, in <skill folder>/wrap-gift/SKILL.md.
```

</details>

Open the `SKILL.md` it wrote. There is a short header (`name`, `description`) and
three sentences with the ten steps in them. Then **delete `WRAPPING.md`**: the skill
is now the only copy.

## 2. Wrap an order in a fresh session

A new session, so the agent knows nothing but the skill.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/wrap-gift for order 42."
```

On Windows in Git Bash, a leading `/` is turned into a file path. Run it in
PowerShell, or put `MSYS_NO_PATHCONV=1` in front.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the wrap-gift skill for order 42."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the wrap-gift skill for order 42."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Use the wrap-gift skill for order 42."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

```text
Use the wrap-gift skill for order 42.
```

</details>

Then check the slip against the ten steps (Node.js needed):

```bash
node .check/check.mjs 42
```

## You should see

The agent finds the order, picks red paper, bubble wrap, a wide silver ribbon,
and writes `wrapped/order-42.txt`. The check ends with `Order 42: all ten steps
right`. You said seven words.

For comparison, delete `wrapped/order-42.txt` and the log line, remove the skill,
and send "Wrap order 42." in a fresh session. The agent has nothing to go on and
invents its own slip: another file name, other fields, no ribbon. The check fails.

If a step comes out wrong in your run, open the skill: the sentence for that step
is probably too short. Edit it by hand, it is only three sentences.

## Try this tomorrow

Next time you paste the same instructions into the chat a second time, stop. Ask
the agent to turn them into a skill instead, and keep it short.

## Go deeper

- `big-skill/` has the same ten steps as a 93-line guide with reasons and
  warnings. Copy it into `.claude/skills/wrap-gift-big/SKILL.md` (or
  `.agents/skills/wrap-gift-big/SKILL.md`), start a fresh session and send
  "/wrap-gift-big for order 17." In our runs the result was just as right as with
  three sentences; the long guide only costs three times the context.
- Skills can also do things: put a script next to `SKILL.md` and tell the skill to
  run it.

Tried it? Tell us how it went in the [Door 10 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-10).
