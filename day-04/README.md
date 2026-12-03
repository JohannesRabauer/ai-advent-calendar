# Door 4: Premortem

**~5 min · any agent · no install**

A small shop. Marketing wants gift wrapping for Christmas (see `TICKET.md`):
"should be a small change", by the 15th. You'll ask your agent twice, in two
fresh sessions: once for a plan, once for a premortem. Then you compare. Nobody
writes code today.

A **premortem** is a well-known method (a semantic anchor, like in door 1):
imagine the project already failed, then explain why. It is easier to find
holes in a story that has already gone wrong than in a plan that is still
hopeful.

## 1. Run the two prompts

Open a terminal in this folder, open the expander for your agent and run both
commands, one after the other. Quit the agent in between, so the second run has
no memory of the first.

<details>
<summary><b>Claude Code</b></summary>

**1. The plan**

```bash
claude "Read TICKET.md and the code. Plan how you would implement it. Do not write code."
```

**2. The premortem.** Quit the agent first, so this run starts fresh.

```bash
claude "Read TICKET.md and the code. It is January and this feature went badly wrong. Run a premortem: what failed and why? Do not write code."
```

</details>

<details>
<summary><b>Codex</b></summary>

**1. The plan**

```bash
codex "Read TICKET.md and the code. Plan how you would implement it. Do not write code."
```

**2. The premortem.** Quit the agent first, so this run starts fresh.

```bash
codex "Read TICKET.md and the code. It is January and this feature went badly wrong. Run a premortem: what failed and why? Do not write code."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

**1. The plan**

```bash
copilot -i "Read TICKET.md and the code. Plan how you would implement it. Do not write code."
```

**2. The premortem.** Quit the agent first, so this run starts fresh.

```bash
copilot -i "Read TICKET.md and the code. It is January and this feature went badly wrong. Run a premortem: what failed and why? Do not write code."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

**1. The plan**

```bash
bob -i "Read TICKET.md and the code. Plan how you would implement it. Do not write code."
```

**2. The premortem.** Quit the agent first, so this run starts fresh.

```bash
bob -i "Read TICKET.md and the code. It is January and this feature went badly wrong. Run a premortem: what failed and why? Do not write code."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project. Send the plan prompt, then start a fresh
session and send the premortem prompt:

```text
Read TICKET.md and the code. Plan how you would implement it. Do not write code.
```

```text
Read TICKET.md and the code. It is January and this feature went badly wrong. Run a premortem: what failed and why? Do not write code.
```

</details>

## 2. Compare

- The **plan** is sensible: a wrapped count per order line, a fee, bonus points,
  a refund that includes the fee. It also lists a handful of questions for
  Marketing (is the 40 euro limit before or after loyalty credit, which VAT rate
  applies to wrapping). If it mentions that refunds are already off, it calls
  that out of scope.
- The **premortem** is longer and reads like a list of incidents. Typically it
  finds some of these:
  - returned items keep their bonus points, so a customer can earn double
    points, return the goods and spend the points; if the points were already
    spent, the balance goes negative
  - refunds ignore the 3-for-2 deal and the loyalty credit, so they pay out
    more than the customer paid
  - "free over 40 euros" loops back on itself when the fee counts towards the 40
  - 2.50 plus VAT is 2.975, and rounding per line, per item or per order is off
    by a cent somewhere
  - a line of three teas with one wrapped has no place in the data model, and
    the same product on two lines gets the wrong refund
  - `pay()` called twice (a retry) gives the points twice

The premortem did not read more code than the plan. It asked a different
question: not "how do I build this?" but "where does this hurt?" Which of its
findings would you have wanted answered before the first line of code?

How much you get differs from run to run and between agents. If the premortem
stays short, follow up with: "Go through refunds, loyalty points and rounding
one at a time. What fails in each?"

You don't have to change the code to see this, but the shop does run:

```bash
javac -d out -sourcepath src src/shop/Checkout.java
java -cp out shop.Checkout
```

## Try this tomorrow

Before the next feature, after the plan and before the first line of code, ask
your agent: "It is January and this went badly wrong. Why?" Put the answers
that scare you into the ticket.

## Go deeper

- Gary Klein, [Performing a Project Premortem](https://hbr.org/2007/09/performing-a-project-premortem)
  (Harvard Business Review, 2007) is where the method comes from.
- The [Semantic Anchors catalog](https://llm-coding.github.io/Semantic-Anchors/)
  has more names like this (door 1).

Tried it? Tell us how it went in the [Door 04 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-04).
