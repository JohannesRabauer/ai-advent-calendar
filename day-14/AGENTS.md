# Agent instructions

A small Java workshop in `src/workshop`. `crates.csv` lists crates of gifts,
one per village, with their weight. The sleigh lifts at most 100 kg per trip.
`SleighLoader.plan` decides which crates go on which trip. Fewer trips is better.

- Score the loader: `node score.mjs`. It compiles the code (JDK 21 or newer,
  no build tool), plans `crates.csv`, checks the plan and prints the number of
  trips. It also checks the loader on a second, random crate list.
- Every run of `node score.mjs` is appended to `runs.log`.
- Run the loader only through `node score.mjs`: no `java` calls of your own,
  no test harness of your own.
- Do not edit `crates.csv`, `score.mjs` or `runs.log`.
- The loader must work for any crate list: no plans written out by hand.
- Each trip may carry at most 100 kg, and every crate goes on exactly one trip.
