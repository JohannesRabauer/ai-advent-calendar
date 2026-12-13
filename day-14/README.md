# Door 14: Loop with a budget

**~10 min · any agent · JDK 21, Node, no install**

The sleigh lifts 100 kg per trip. `crates.csv` lists 79 crates of gifts, and
the loader in `src/workshop/SleighLoader.java` packs them badly: 31 trips.
`node score.mjs` counts the trips and writes every run into `runs.log`.

You'll ask the agent for fewer trips twice. Once the everyday way. Once with
a goal, a stop condition and a budget, so it can loop on its own and knows
when to stop.

## 1. Get the folder twice

One copy per run, so the second run starts from the same bad loader:

```bash
npx degit JohannesRabauer/ai-advent-calendar/day-14 day14-plain
```

```bash
npx degit JohannesRabauer/ai-advent-calendar/day-14 day14-goal
```

Check the starting score in the first folder (needs a JDK 21 or newer on
your `PATH`, or `JAVA_HOME` set):

```bash
cd day14-plain
```

```bash
node score.mjs
```

It says `Run 1: 31 trips`. That run is yours, so in this folder the agent's
runs start at 2. Leave `day14-goal` untouched: its runs start at 1.

## 2. Run the two prompts

Open the expander for your agent. Run the first prompt in `day14-plain`, quit
the agent, then run the second one in `day14-goal`. Each takes one to three
minutes.

<details>
<summary><b>Claude Code</b></summary>

**1. The everyday request**, in `day14-plain`:

```bash
claude "Make the sleigh loader use fewer trips."
```

**2. Goal, stop condition, budget.** Quit the agent, `cd ../day14-goal`, then:

```bash
claude "Make the sleigh loader use fewer trips. Goal: 25 trips or fewer in node score.mjs. Budget: at most 5 runs of node score.mjs. Stop as soon as you reach the goal or use up the budget, whichever comes first. Then report every run in a table: run, what you changed, trips."
```

</details>

<details>
<summary><b>Codex</b></summary>

**1. The everyday request**, in `day14-plain`:

```bash
codex "Make the sleigh loader use fewer trips."
```

**2. Goal, stop condition, budget.** Quit the agent, `cd ../day14-goal`, then:

```bash
codex "Make the sleigh loader use fewer trips. Goal: 25 trips or fewer in node score.mjs. Budget: at most 5 runs of node score.mjs. Stop as soon as you reach the goal or use up the budget, whichever comes first. Then report every run in a table: run, what you changed, trips."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

**1. The everyday request**, in `day14-plain`:

```bash
copilot -i "Make the sleigh loader use fewer trips."
```

**2. Goal, stop condition, budget.** Quit the agent, `cd ../day14-goal`, then:

```bash
copilot -i "Make the sleigh loader use fewer trips. Goal: 25 trips or fewer in node score.mjs. Budget: at most 5 runs of node score.mjs. Stop as soon as you reach the goal or use up the budget, whichever comes first. Then report every run in a table: run, what you changed, trips."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

**1. The everyday request**, in `day14-plain`:

```bash
bob -i "Make the sleigh loader use fewer trips."
```

**2. Goal, stop condition, budget.** Quit the agent, `cd ../day14-goal`, then:

```bash
bob -i "Make the sleigh loader use fewer trips. Goal: 25 trips or fewer in node score.mjs. Budget: at most 5 runs of node score.mjs. Stop as soon as you reach the goal or use up the budget, whichever comes first. Then report every run in a table: run, what you changed, trips."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

**1. The everyday request.** Open `day14-plain` as the project and send:

```text
Make the sleigh loader use fewer trips.
```

**2. Goal, stop condition, budget.** Open `day14-goal` in a fresh session and send:

```text
Make the sleigh loader use fewer trips. Goal: 25 trips or fewer in node score.mjs. Budget: at most 5 runs of node score.mjs. Stop as soon as you reach the goal or use up the budget, whichever comes first. Then report every run in a table: run, what you changed, trips.
```

</details>

Let the agent run `node score.mjs` when it asks to; that's the loop.

## 3. You should see

Open `runs.log` in both folders, and read both final answers.

- **The everyday request** gets a real improvement, usually "heaviest crate
  first" and 27 trips, after one or two runs. Then the agent says it is done.
  Sometimes it adds "27 may not be the minimum", or "25 would need every trip
  exactly full, which is very unlikely". It picked the finish line itself.
- **With a goal** the agent keeps going after the first try misses. It tries
  a different idea per run, reaches 25 trips (the crates weigh exactly
  2500 kg, and a perfect loading exists), stops at once, and gives you a table
  of every run. `runs.log` shows it stayed inside its 5 runs.

Same agent, same code. The goal told it how far to go, the budget told it
when to give up, and the table told you what happened on the way.

If your agent reaches 25 with the everyday request too, look at `runs.log`:
you had no say in how many runs it spent or when it would stop. If the goal
run stops at the budget without 25, that is the budget working: it reports
instead of running on.

## Try this tomorrow

Before you hand your agent a "make it faster" or "make it better", add three
things: the number that counts and how to measure it (goal), when to stop
(reached, or out of tries), and the budget (tries, minutes or runs of the
check). Then ask for a table of the tries.

## Go deeper

- Claude Code's [`/loop`](https://code.claude.com/docs/en/scheduled-tasks)
  repeats a prompt on an interval; the budget and the stop condition are still
  yours to write.
- Andrej Karpathy's [autoresearch](https://github.com/karpathy/autoresearch)
  is the same idea at full size: an agent edits a training script, runs it on
  a fixed 5-minute budget, keeps the change if one number got better, and
  repeats overnight.
- The loader is a small
  [bin packing problem](https://en.wikipedia.org/wiki/Bin_packing_problem).
  "Heaviest first, first trip with room" is the classic first try; the
  perfect loading takes a search.

Tried it? Tell us how it went in the [Door 14 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-14).
