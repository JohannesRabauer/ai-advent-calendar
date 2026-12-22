# Agent instructions

A small Java workshop in `src/workshop`: gifts and the sleigh route. One function is still missing:
`SleighRoute.sortForSleighRoute`. `SPEC.md` describes exactly what it has to do.

- `node check.mjs` compiles the code, runs 25 cases from `checks/RouteCheck.java` and prints how many
  pass and which fail. Needs a JDK 21 or newer.
- The check is the judge's tool, not yours. While you write your attempt, do not run it and do not
  read `checks/`. Write the function from `SPEC.md`, make sure it compiles (`javac`), and stop.
  When the judge asks you to merge or compare several attempts, running the check is fine.
- Do not edit `checks/` or `check.mjs`.
- Use only the JDK. No libraries.
