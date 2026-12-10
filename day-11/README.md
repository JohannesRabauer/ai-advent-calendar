# Door 11: Official docs for an unfamiliar library

**~8 min (plus a slow first build) · any agent · needs a JDK 21 and Node.js**

A small Vaadin 25.3 app: a home page, a gift list and a gift page. The ticket
(`TICKET.md`) asks for a breadcrumb trail on the gift page. Vaadin added its
`Breadcrumbs` component in 25.2, recently enough that your agent has probably never
seen it used. You'll let the agent do the ticket twice: once on its own, once with
Vaadin's official documentation server connected.

**The first build is slow.** Maven downloads Vaadin and Spring Boot (a few hundred
MB) the first time, which can take several minutes. After that it takes seconds.
If you want to warm it up first: `./mvnw -q compile` (`mvnw.cmd -q compile` on
Windows).

## 1. Run A: the agent on its own

Open a terminal in this folder, open the expander for your agent and run the
command. Say yes when it asks to compile.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Work through TICKET.md."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Work through TICKET.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Work through TICKET.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Work through TICKET.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Work through TICKET.md.
```

</details>

Quit the agent and check the result (needs Node.js; the first compile is slow if you
did not warm it up):

```bash
node .check/check.mjs
```

Then start run B from a clean copy: delete the folder and fetch the door again
(the Maven downloads are kept, so the second build is fast).

## 2. Run B: connect Vaadin's documentation server

Vaadin runs an official MCP server at `https://mcp.vaadin.com/docs`. It is free and
needs no account or licence. Add it for your agent, then run the same prompt in a
fresh session.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude mcp add --transport http vaadin https://mcp.vaadin.com/docs --scope project
claude "Work through TICKET.md."
```

This writes a `.mcp.json` into this folder. Claude Code asks you once to trust it:
say yes. Inside Claude Code, `/mcp` shows whether `vaadin` is connected.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex mcp add vaadin --url https://mcp.vaadin.com/docs
codex "Work through TICKET.md."
```

This saves the server in your global `~/.codex/config.toml` (needs Codex 0.46 or
newer). Remove it afterwards with `codex mcp remove vaadin`.

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot mcp add --transport http vaadin https://mcp.vaadin.com/docs
copilot -i "Work through TICKET.md."
```

This saves the server in your user configuration. Remove it afterwards with
`copilot mcp remove vaadin`.

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob mcp add --transport http vaadin https://mcp.vaadin.com/docs
bob -i "Work through TICKET.md."
```

The server is saved for this folder only (project scope). Remove it afterwards with
`bob mcp remove vaadin`.

</details>

<details>
<summary><b>Any other agent</b></summary>

Add an HTTP (streamable-http) MCP server named `vaadin` with the URL
`https://mcp.vaadin.com/docs`, then send the same prompt. Vaadin's page "MCP Server
for Vaadin" lists the setup for more tools.

</details>

Quit, then `node .check/check.mjs` again.

**What the server is.** It is Vaadin's documentation server, hosted in the EU. Vaadin
says it keeps no record of your questions, and reports only the tool name, how long
the call took and the length of the question (not the question) for usage
statistics. If your company cannot send queries to a service outside its network,
use the alternative below instead.

## You should see

Run A: the agent finds the `Breadcrumbs` class (it looks inside the Vaadin jar), the
project compiles, and the agent says it is done. But the check says the trail does
not work: `Breadcrumbs` has two modes, and the default one builds the trail from the
route hierarchy. Adding items by hand there throws an `IllegalStateException` when
the page opens. The code looks right, compiles, and fails when you open the page.
In our runs this happened 3 of 3 times.

Run B: the agent looks the component up first (it calls the server's tools, for
example `get_java_symbol` or `search_vaadin_docs`), finds the page about the modes
and uses `Breadcrumbs.Mode.MANUAL` (or lets the router build the trail). The check
says `Right`. In our runs this worked every time the server was connected. Watch
the agent's tool calls: if you see no `vaadin` call, the server was not loaded (run
`/mcp` in Claude Code to see whether it is connected, restart the agent if not), and
you get run A again, or a trail drawn by hand with plain links.

If your agent got run A right, run it again: the point is that "it compiles" was
not enough. If you want to see the crash, start the app (`./mvnw spring-boot:run`,
slow the first time because it also downloads Node.js and the front-end packages),
open `http://localhost:8080/gifts` and click a gift.

## If you can't use the MCP server

Give the agent the documentation instead. Tell it to read the page first:

```text
Read https://vaadin.com/docs/latest/components/breadcrumbs and https://vaadin.com/docs/latest/llms.txt, then work through TICKET.md.
```

Vaadin's `llms.txt` lists its pages in a form made for agents. Pasting the page
text into the prompt works too. It is less automatic than the server, but it is the
same idea: let the agent read the manual.

## Try this tomorrow

When your project uses a library that is new or changes fast, look for its
official MCP server or `llms.txt` before you start, and add it to the project's
agent setup. Same when you paste a link to the spec into the prompt: you are
doing the same thing by hand.

## Go deeper

- Vaadin's own plugin installs the MCP server together with a set of Vaadin skills:
  `/plugin marketplace add vaadin/agent-marketplace`, then
  `/plugin install vaadin-skills@vaadin-marketplace` (Claude Code), or
  `codex plugin marketplace add vaadin/agent-marketplace --ref main`.
- `get_new_apis` is one of the server's tools: ask the agent "what is new in
  Vaadin 25.3?" with the server connected.

Tried it? Tell us how it went in the [Door 11 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-11).
