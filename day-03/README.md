# Door 3: Talk, don't type

**~10 min · Claude Code, Codex, GitHub Copilot CLI, IBM Bob · no install (uses your computer's built-in dictation)**

A tiny loading dock app in `src/dock` packs tonight's gifts into a sack,
heaviest first. Last night the sack was too heavy and tore. The dock wants the
app to stop that from happening.

You won't type a ticket. You'll talk about the feature for two minutes, the
way you would explain it to a colleague, and let the agent write it up.

## 1. Ramble for two minutes

Open a new file `RAMBLE.md` in any editor (Notepad, TextEdit, VS Code), start
dictation and just talk. Don't tidy up, don't restart when you get something
wrong, correct yourself out loud.

| System | Start dictation |
|---|---|
| Windows 10/11 | press `Win` + `H` |
| macOS | turn it on once in System Settings → Keyboard → Dictation, then press the microphone key or the shortcut shown there |
| Linux or no microphone | use your phone's keyboard microphone and send yourself the text, or use `sample-ramble.md` (see below) |

Things to talk about, if you're stuck: when should the app check the weight?
What's the limit? What happens to the gift that doesn't fit? Does anything
need special care? Who decides at the dock: the app or the person? Any
language works; ask for the spec in English if you like.

Rather talk about a feature of your own project? Go ahead. The spec then
can't be checked against code, but the contradictions still show.

**No microphone?** `sample-ramble.md` is a real-sounding two-minute ramble
about this feature, dictated and unedited. Use `sample-ramble.md` instead of
`RAMBLE.md` in the command below.

## 2. Let the agent write the spec

The folder ships a small skill, `ramble-to-spec`. Open a terminal in this
folder, open the expander for your agent and run the command.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "/ramble-to-spec RAMBLE.md"
```

On Windows in Git Bash, a leading `/` is turned into a file path. Run the
command in PowerShell, or put `MSYS_NO_PATHCONV=1` in front of it.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Use the ramble-to-spec skill on RAMBLE.md."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Use the ramble-to-spec skill on RAMBLE.md."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Use the ramble-to-spec skill on RAMBLE.md."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project. If your agent reads skills, point it at
`.agents/skills/ramble-to-spec/SKILL.md`. Otherwise paste that file's text
into the chat first. Then send:

```text
Use the ramble-to-spec skill on RAMBLE.md.
```

</details>

You can also skip the file: start your agent, type the skill name (or "Use the
ramble-to-spec skill on this:"), then start dictation right in the prompt and
talk. Press Enter when you're done.

## 3. Read SPEC.md

Your two minutes of "um" and "no wait" are now one page: what the feature
does, one decision per bullet, in plain words.

The part to look at is **Contradictions** and **Open questions**. The agent
quotes the places where you said two different things and asks which one you
meant, instead of picking one quietly. With the sample ramble you should see
at least:

- the limit: 20 kilos, then "no wait, 15", then "anything over 20" again;
- warn only and let the person decide, then "shouldn't let you close the sack";
- fragile gifts "on top", but also "loaded first", and first in goes to the
  bottom;
- what happens to the gifts that don't fit ("we'll figure that out");
- and from the code: there is no way to mark a gift as fragile yet.

Answer the questions in the chat, and the agent updates `SPEC.md`. That's the
spec you'd hand to the agent before any code.

Most people don't notice they said 20 and 15 until the agent shows them.
That's the point: talking is fast and gets everything out, and the agent does
the tidying and the checking. Without the skill, agents often pick one side
quietly ("this spec assumes 15 kg"); the skill tells it not to.

If your spec has no contradictions, check whether you really had none, or
ask: "What did I say twice in different ways?"

## Try this tomorrow

Before your next feature, talk it through out loud for two minutes into a
file, then let the agent write the spec and list what you contradicted. Copy
`.claude/skills/ramble-to-spec` (or `.agents/skills/ramble-to-spec`) into your
own project to keep the skill.

## Run the dock (optional)

Needs a JDK:

```bash
javac -d out -sourcepath src src/dock/LoadingDock.java
java -cp out dock.LoadingDock
```

## Go deeper

- Speaking is a lot faster than typing, and you leave out less: a typed
  one-liner holds what you thought of while typing, a ramble holds what you
  know. For a comparison, start a fresh session and ask for a spec from the
  one-liner "Add a sack weight limit to the loading dock". A good agent won't
  guess; it hands you a list of questions, and you are back to typing the
  answers. The ramble had already answered most of them.
- Built-in dictation help: [Windows voice typing](https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc),
  [macOS dictation](https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac).
- The skill is a plain Markdown file in `.agents/skills/ramble-to-spec/SKILL.md`.
  Read it, change the template to the spec format your team uses.

Tried it? Tell us how it went in the [Door 03 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-03).
