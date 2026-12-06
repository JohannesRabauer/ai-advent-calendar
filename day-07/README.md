# Door 7: Party mode

**~10 min · any agent · no install · no code**

`DESIGN.md` holds one open design question: how the gift sorter should decide
the loading order. The workshop has three opinions on it. No code today: you
are the referee.

The folder comes with a small skill called `panel` (in `.claude/skills` and
`.agents/skills`, nothing to install). It makes the agent speak as three people
who each have to argue their own side: the fast Wichtel (ship the simple
thing), the careful Wichtel (what breaks?) and the customer (what do I
actually get?).

Read `DESIGN.md` first, it is short, and decide for yourself what you would
build.

## 1. One answer first

Open a terminal in this folder, open the expander for your agent and ask the
plain question. You get one answer.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Read DESIGN.md and answer its question."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Read DESIGN.md and answer its question."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Read DESIGN.md and answer its question."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Read DESIGN.md and answer its question."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Read DESIGN.md and answer its question.
```

</details>

It is probably a good answer: one option, a list of reasons, what to leave
out. Note which option it picked.

## 2. Now the panel

Quit the agent and start a new session.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/panel DESIGN.md"
```

On Windows in Git Bash, a leading `/` is turned into a file path. If the agent
says it got `C:/Program Files/Git/panel`, run the command in PowerShell, or put
`MSYS_NO_PATHCONV=1` in front of it.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the panel skill on DESIGN.md"
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the panel skill on DESIGN.md"
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Use the panel skill on DESIGN.md"
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project, make sure it reads `.agents/skills` (or copy
`panel/SKILL.md` to where it looks for skills) and send:

```text
Use the panel skill on DESIGN.md
```

</details>

## 3. What you should see

Three people, three different positions, and a short fight. Typically:

- The **fast Wichtel** keeps the current weight sorter and adds one small rule.
  It is simple and testable this week.
- The **careful Wichtel** wants deadline first, plus a way to know which gifts
  are fragile, and a dry run on all 5,000 gifts before the 24th.
- The **customer** doesn't care how. Late gifts and broken gifts are what they
  notice, and they say which of the two hurts more.

Then they answer each other by name. Nobody gives in just to be nice. At the
end you get "For the referee": where each stands, what is still open, and one
question for you to decide.

Compare it with step 1. The single answer sounds sure. The panel shows you
where that answer is expensive: who pays for it, and what it needs that you
don't have yet (the fragile data, for one). The decision stays with you.

The positions change from run to run. If two of the three agree from the start,
ask: "Run it again. Each of them must argue what the others are missing."

## Try this tomorrow

When you hesitate between designs, ask for a panel instead of a recommendation.
Copy `.claude/skills/panel` (and `.agents/skills/panel`) into your project and
edit the three people for your problem: a security person, a person who
maintains it, the user.

## Go deeper

- The skill is one short file: read `.agents/skills/panel/SKILL.md` and change
  the rules. The "no early agreement" rule is what keeps the panel from
  collapsing into one opinion.
- [BMad's party mode](https://github.com/bmad-code-org/BMAD-METHOD) is the big
  version: a whole cast of named agent roles (analyst, architect, product
  manager, tester) that discuss your question in rounds. It needs the BMad
  framework installed, which is too heavy for a 10-minute door, so look at it
  when this one has caught your interest.

Tried it? Tell us how it went in the [Door 07 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-07).
