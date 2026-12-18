# Door 19: Run locally first

**~10 min · any agent · needs a JDK 21 and Node**

A small Java app for the Christmas market shop. It loads gifts from a cloud
API into a database. The workshop has no cloud keys, no database server and
very bad wifi. You ask your agent to make it start with nothing at all.

You need `java` (JDK 21 or newer) and `node` on your path. Check with
`java -version` and `node -v`.

## 1. See it fail

```bash
node start.mjs
```

It stops with `DATABASE_URL is not set`. The real app needs a database and an
API key.

## 2. Ask for a version that starts with nothing

Open a terminal in this folder and open the expander for your agent.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Make this start locally with zero infrastructure: no database server, no cloud keys. Keep the real setup working."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Make this start locally with zero infrastructure: no database server, no cloud keys. Keep the real setup working."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Make this start locally with zero infrastructure: no database server, no cloud keys. Keep the real setup working."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Make this start locally with zero infrastructure: no database server, no cloud keys. Keep the real setup working."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Make this start locally with zero infrastructure: no database server, no cloud keys. Keep the real setup working.
```

</details>

## 3. Start it and check it

When the agent is done, quit it and run:

```bash
node start.mjs
node check.mjs
```

`check.mjs` does two things. It starts the app without any variables. Then it
starts it again with `DATABASE_URL`, `GIFT_API_KEY` and `GIFT_API_URL` set to
fake values (a fake gift API on your own computer, a made-up JDBC URL) and
checks that the real path is still taken: the API call with the key, and the
JDBC URL.

## You should see

- `node start.mjs` now prints the gift list in about a second, with no
  environment variables set.
- In the code: the agent put the database and the gift API behind two small
  interfaces and added an in-memory version of each, a fake gift client and a
  fake repository. `Main` picks the real ones when the variables are set and the
  local ones when they are not.
- `node check.mjs` passes: the local start works, and the real setup still
  calls the gift API with the key and uses the JDBC URL.

No Docker, no H2, no cloud account. Agents differ: some print a note that the
local mode is active, some add a flag like `--local`. If your agent made the
local mode the default and the real one opt-in, or the other way around, both
are fine as long as `node check.mjs` passes. If it does not, tell the agent the
failed line and let it fix it.

## Try this tomorrow

When you start a new project with your agent, ask in the first prompt for a
version that runs with zero infrastructure: in-memory storage and fake clients
behind interfaces. Then the agent, your tests and your next teammate can start
the app in seconds, on a train, with no keys.

## Go deeper

- `check.mjs` is the safety net for "keep the real setup working": without it
  you would only find out in production.
- A fake client is also the easiest way to test the error cases the real API
  rarely gives you.

Tried it? Tell us how it went in the [Door 19 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-19).
