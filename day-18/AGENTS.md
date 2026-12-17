# Agent instructions

A report generator for the Nice List. The data is `deeds.csv` (one row per
deed). The generator is `report.mjs`, plain Node without packages, and it
writes `report.md`. Run it with `node report.mjs`.

- `check.mjs` is the user's own gate. Run it or read it only when the user asks
  you to.
- Do not change `deeds.csv` or `check.mjs`.
- `README.md` and any `PROMPT*.md` you were not pointed at are for the user, not
  for you. Read only the prompt file the user names.
