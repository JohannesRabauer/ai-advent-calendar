# Door 1: Semantic anchors

**~3 min · any agent · no install**

You have rough meeting notes in `DECISION.md`. You'll turn them into a
decision document twice: once with an everyday request, once by naming a
well-known method. Then you compare.

## What is a semantic anchor?

A name for a well-known method that the agent already knows. Say the name and
you get the whole method, without describing it. Some of the most primary ones
(from the [Semantic Anchors catalog](https://llm-coding.github.io/Semantic-Anchors/)):

| Anchor | What the agent reaches for |
|---|---|
| [ADR according to Nygard](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/adr-according-to-nygard.adoc) | a decision record: status, context, decision, consequences |
| [MADR](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/madr.adoc) | a decision record that keeps every option with its pros and cons |
| [arc42](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/arc42.adoc) | a structured architecture document |
| [Given-When-Then](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/bdd-given-when-then.adoc) | acceptance criteria as scenarios |
| [TDD, London School](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/tdd-london-school.adoc) | test-first with mocks, designed from the outside in |
| [SOLID Principles](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/solid-principles.adoc) | five object-oriented design rules |
| [Pyramid Principle](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/pyramid-principle.adoc) | answer first, then the supporting arguments |
| [5 Whys](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/five-whys.adoc) | a root-cause analysis |
| [MoSCoW](https://github.com/LLM-Coding/Semantic-Anchors/blob/main/docs/anchors/moscow.adoc) | a priority list: must, should, could, won't |

An anchor compresses a method, it does not replace precise instructions. If you
need a specific variant, still say so.

## 1. Run the two prompts

Open a terminal in this folder, open the expander for your agent and run both
commands, one after the other. Quit the agent in between, so the second run has
no memory of the first.

<details>
<summary><b>Claude Code</b></summary>

**1. The everyday request**

```bash
claude "Read DECISION.md and write up the decision so people can find it later. Save it as result-described.md."
```

**2. Name the method.** Quit the agent first, so this run starts fresh.

```bash
claude "Read DECISION.md and write a MADR. Save it as result-named.md."
```

</details>

<details>
<summary><b>Codex</b></summary>

**1. The everyday request**

```bash
codex "Read DECISION.md and write up the decision so people can find it later. Save it as result-described.md."
```

**2. Name the method.** Quit the agent first, so this run starts fresh.

```bash
codex "Read DECISION.md and write a MADR. Save it as result-named.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

**1. The everyday request**

```bash
copilot -i "Read DECISION.md and write up the decision so people can find it later. Save it as result-described.md."
```

**2. Name the method.** Quit the agent first, so this run starts fresh.

```bash
copilot -i "Read DECISION.md and write a MADR. Save it as result-named.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

**1. The everyday request**

```bash
bob -i "Read DECISION.md and write up the decision so people can find it later. Save it as result-described.md."
```

**2. Name the method.** Quit the agent first, so this run starts fresh.

```bash
bob -i "Read DECISION.md and write a MADR. Save it as result-named.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

**1. The everyday request.** Open this folder as the project and send:

```text
Read DECISION.md and write up the decision so people can find it later. Save it as result-described.md.
```

**2. Name the method.** Start a fresh session and send:

```text
Read DECISION.md and write a MADR. Save it as result-named.md.
```

</details>

## 2. Compare

Open `result-described.md` and `result-named.md` side by side.

- The first one is probably a decent write-up already: today's agents are good
  at "write up a decision". It names SQLite and a few reasons, under headings
  the agent picked.
- The second one follows the MADR template: "Context and Problem Statement",
  "Considered Options", a line starting `Chosen option: "SQLite", because ...`,
  and under "Pros and Cons of the Options" every option from the notes with
  `Good, because ...` and `Bad, because ...` bullets. The rejected options
  (the "don't edit at the same time" rule, PostgreSQL, JSON files) are kept with
  their reasons, which is what you need when someone asks "why not Postgres?" in
  a year.

Four words ("write a MADR") got you a template with a dozen rules you never
typed. Try describing that template in a prompt and see how long it gets.

If your two files look alike, run the first prompt once more in a fresh
session: the everyday request picks its own headings each time, the named
template doesn't.

## Try this tomorrow

Name the method instead of describing it. Pick an anchor from the table at the
top that fits what you are about to ask your agent for, and use its name in your
next prompt.

## Go deeper

- [Semantic Anchors catalog](https://llm-coding.github.io/Semantic-Anchors/):
  230+ anchors to browse and search, and the
  [about page](https://llm-coding.github.io/Semantic-Anchors/about) explains
  what makes a good one. Source on
  [GitHub](https://github.com/LLM-Coding/Semantic-Anchors).
- [Why 5 words can beat a 200-line prompt](https://rdmueller.github.io/pages/blog/200-line-prompt.html),
  and where the idea stops working.
- Matt Pocock calls the same idea a **leading word**: a compact concept the
  model already holds, which the agent thinks with while it works. See his
  [writing-for-agents skill](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md)
  and [its docs page](https://github.com/mattpocock/skills/blob/main/docs/productivity/writing-for-agents.md).

Tried it? Tell us how it went in the [Door 01 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-01).
