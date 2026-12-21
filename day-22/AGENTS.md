# Agent instructions

A small Java workshop in `src/workshop`: gifts, the Nice List and gift sorters.

- `TASKS.md` lists five tasks. Each has a check: `node check.mjs <number>` compiles the code and
  runs it (`node check.mjs` alone runs all five). Needs a JDK 21 or newer.
- Do not edit `checks/` or `check.mjs`.
- Two helpers are defined for this project: `quick-wichtel` (small, fast, cheap model) and
  `strong-wichtel` (strong model). Hand a task to a helper only when the user asks you to.
- Tasks are independent, but tasks 1 to 4 touch different files than task 5.
- A helper finishes a task only when its check prints `PASS`, and reports in one or two lines.
