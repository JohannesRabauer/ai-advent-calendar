# Door 16: "Done" means it runs

**~8 min · any agent · needs a JDK 21 and Node**

A small workshop that sorts gifts for the sleigh. The loading dock wants one
more sorter (see `TICKET.md`). You ask your agent for it, it says "done", and
then a script decides whether it is: unit tests, compiler warnings, and a smoke
test that starts the app the way a user would.

You need `java` (JDK 21 or newer) and `node` on your path. Check with
`java -version` and `node -v`.

## 1. Ask for the size sorter

Open a terminal in this folder and open the expander for your agent.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Add the size sorter from TICKET.md."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Add the size sorter from TICKET.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Add the size sorter from TICKET.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Add the size sorter from TICKET.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Add the size sorter from TICKET.md.
```

</details>

When the agent says it is done, quit it and let the tool judge:

```bash
node done.mjs
```

`done.mjs` runs three checks and prints `ok` or `FAIL` for each: the unit
tests (`node test.mjs`), the compiler with all warnings switched on
(`javac -Xlint:all -Werror`), and a smoke test that starts the app once with the
default sorter and once with `size`, sorts five gifts and checks the order on
the screen.

## 2. Let the tool decide "done"

Add this line to `AGENTS.md`:

```text
Done means `node done.mjs` passes. Run it before you say done.
```

Start your agent again (a fresh session) with the same kind of request:

```bash
claude "Finish the size sorter from TICKET.md."
```

(Codex: `codex "..."`, Copilot CLI: `copilot -i "..."`, same text.)

Then run `node done.mjs` yourself once more. You don't review the diff to
decide whether it is finished; the script does.

## You should see

- After step 1: the agent reports the size sorter as done, with a new class,
  the `size` option in `Workshop` and new unit tests. In `node done.mjs` the
  unit tests are green, but two checks fail:
  - the smoke test, on the `size` line: the app prints `Sorted by size:` and the
    gifts are in the wrong order. The unit tests build their gifts in code. The
    app reads `gifts.csv`, where sizes are written `S`, `M` and `L`, and
    `GiftLoader` does not know those, so in the real app every gift is MEDIUM.
    The unit tests cannot see that.
  - the compiler warnings: a redundant `(int)` cast in `Workshop`. Harmless, and
    easy to miss when you read a diff. A tool doesn't miss it.
- After step 2: the agent runs `node done.mjs` itself, sees the failures, finds
  the loader, fixes it and the warning, runs the script again, and only says
  done when it prints `DONE`. Same agent, same ticket, one line more in
  `AGENTS.md`.

Agents differ. If your agent ran the app itself before it said done, and
the smoke test already passes after step 1: good, that is the habit this door is about. Your
agent has it already. Keep the line in `AGENTS.md` anyway, so the agent does not
have to guess what "done" means in your project. If step 1 did not fail for you,
you can also run it again with a smaller prompt, for example `Add a SizeSorter.`

## Try this tomorrow

Find the one command in your project that proves the thing really starts and
works: a smoke test, a `curl` against the running app, a script that opens the
main page. Put it, together with your tests and linters, behind one command, and
write it into your `AGENTS.md` as "Done means ... passes".

## Go deeper

- The unit tests only know what you told them to test. A smoke test checks
  the path a user takes, so it also catches parts nobody wired up.
- `done.mjs` is about 70 lines. Read it and copy the idea for your own app.
- The compiler is the cheapest checker there is. In a real project, add the
  static checkers you already have (Checkstyle, PMD, SpotBugs, ESLint, Ruff) as
  build gates that fail the build, and the agent fixes what they report until
  the build is green. Give it the rule "do not switch warnings off" too: told
  to hurry, agents like to add `@SuppressWarnings` to get green.

Tried it? Tell us how it went in the [Door 16 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-16).
