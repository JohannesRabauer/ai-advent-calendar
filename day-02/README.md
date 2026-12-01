# Door 2: Grill me

**~15 min · Claude Code, Codex, GitHub Copilot CLI, IBM Bob · installs three skills**

A small shop. Marketing wants discount codes for Christmas (see `TICKET.md`).

Don't let the agent code yet. Install Matt Pocock's grilling skills, then
start your agent here and let it grill you first.

## 1. Install the skills

Needs Node.js (`npx`). Run it inside this folder, in any shell on any OS:

```bash
npx skills@latest add mattpocock/skills -s grill-with-docs -s grilling -s domain-modeling -a claude-code -a codex -a github-copilot --copy -y
```

The skills are copied into this folder only (`.claude/skills`,
`.agents/skills`), nothing lands in your home directory. Delete the folder
and they are gone.

## 2. Start your agent here and grill

Open a terminal in this folder and open the expander for your agent.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/grill-with-docs TICKET.md"
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the grill-with-docs skill on TICKET.md. Grill me first, do not write code yet."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the grill-with-docs skill on TICKET.md. Grill me first, do not write code yet."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

IBM Bob reads skills from `.bob/skills`, not `.agents/skills`. Copy them over once (Node,
any shell):

```bash
node -e "require('fs').cpSync('.agents/skills','.bob/skills',{recursive:true})"
```

```bash
bob -i "Use the grill-with-docs skill on TICKET.md. Grill me first, do not write code yet."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Install the skills for it (add `-a <agent>` to the command above, see
`npx skills@latest add --help`), open this folder as the project and send:

```text
Use the grill-with-docs skill on TICKET.md. Grill me first, do not write code yet.
```

</details>

The agent should ask questions about the ticket (deals, the newsletter code,
loyalty points) before it touches any code. Answer them, and it writes the
terms you settled into `GLOSSARY.md` as you go: the code's `Discount` is what
Marketing calls a deal, so the new thing gets its own name.

On Windows in Git Bash, a leading `/` is turned into a file path. If the agent
says it got `C:/Program Files/Git/grill-with-docs`, run the command in
PowerShell, or put `MSYS_NO_PATHCONV=1` in front of it.

## Try this tomorrow

Run the install line in your own project, and start your next feature with
`/grill-with-docs` before any code exists.

## Run the shop (optional)

Needs a JDK:

```bash
javac -d out -sourcepath src src/shop/Checkout.java
java -cp out shop.Checkout
```

## Go deeper

- [mattpocock/skills](https://github.com/mattpocock/skills) (MIT): the grilling skills
  and many more, one skill per folder.
- The idea behind the glossary: a shared vocabulary that the agent and the code
  both use, so a word means one thing.

Tried it? Tell us how it went in the [Door 02 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-02).
