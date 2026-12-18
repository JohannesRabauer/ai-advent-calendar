# Agent instructions

A small Java app in `src/giftshop`: it loads the gift catalog from a cloud gift
API into the shop database (JDBC) and prints it. Plain `javac`, no build tool,
no dependencies. Needs a JDK 21 or newer.

- Start it: `node start.mjs` (compiles into `out/` and runs `giftshop.Main`).
- The real setup uses these environment variables: `DATABASE_URL` (a JDBC URL,
  with the driver on the classpath), `GIFT_API_KEY`, and optionally
  `GIFT_API_URL`.
- `node check.mjs` checks the app: it starts without any variables, and it still
  uses the real gift API client and the real JDBC URL when the variables are set.
- Do not change `check.mjs`.
