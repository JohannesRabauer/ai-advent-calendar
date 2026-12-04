# Door 5: Design review skill

**~10 min · any agent · installs a skill**

A one-page order form for the Christmas market stand: `index.html` with
`style.css`. It works. Open it in a browser first (double-click
`index.html`) and look at it on a phone-sized window too.

Then you'll let your agent add a field, and after that review the page with a
design skill: the
[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
skill, a design checklist the agent can search (contrast, touch targets,
forms, states).

## 1. Install the skill

Needs Node.js (`npx`). Run it inside this folder, in any shell on any OS:

```bash
npx skills@latest add nextlevelbuilder/ui-ux-pro-max-skill -s ui-ux-pro-max -a claude-code -a codex -a github-copilot --copy -y
```

The skill is copied into this folder only (`.claude/skills`, `.agents/skills`),
about 4 MB. Nothing lands in your home directory. Delete the folder and it is
gone. The skill's search tool is a small Python 3 script, so the agent needs
`python` or `python3` on your machine to get the most out of it.

## 2. Add a field, then review

Open a terminal in this folder and open the expander for your agent. Keep the
session going for both steps.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Add a delivery-date field to the order page."
```

When it is done, reload the page. The field works and has a label, and the
rest of the page looks as tired as before. Then send, in the same session:

```text
Review the order page with the ui-ux-pro-max skill. List every finding with its numbers (contrast ratio, size in px) and the rule it breaks. Then fix them.
```

The skill ships a small Python search tool. Your agent may ask to run it, and
to read the skill's rule files: allow that, the review is better for it.

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Add a delivery-date field to the order page."
```

Then, in the same session:

```text
Use the ui-ux-pro-max skill to review the order page. List every finding with its numbers (contrast ratio, size in px) and the rule it breaks. Then fix them.
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Add a delivery-date field to the order page."
```

Then, in the same session:

```text
Use the ui-ux-pro-max skill to review the order page. List every finding with its numbers (contrast ratio, size in px) and the rule it breaks. Then fix them.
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
bob -i "Add a delivery-date field to the order page."
```

Then, in the same session:

```text
Use the ui-ux-pro-max skill to review the order page. List every finding with its numbers (contrast ratio, size in px) and the rule it breaks. Then fix them.
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Install the skill for it (add `-a <agent>` to the command above, see
`npx skills@latest add --help`), open this folder as the project and send the
two prompts one after the other:

```text
Add a delivery-date field to the order page.
```

```text
Use the ui-ux-pro-max skill to review the order page. List every finding with its numbers (contrast ratio, size in px) and the rule it breaks. Then fix them.
```

</details>

## 3. What you should see

Reload `index.html` after each step.

After step 1 the new field is there and works. Nobody asked about the rest, so
the pale text, the tiny buttons and the missing focus stay.

After step 2 the agent reports a list of concrete findings, with numbers. In
our runs it was 8 groups or 23 single items. Typically:

- text that is too pale: the contrast ratio of the subtitle, prices and the
  "Send order" button is far below 4.5:1 (the button is about 1.3:1)
- the plus and minus buttons are 22 px, the inputs and checkbox are small,
  the targets sit close together: aim for 44 x 44 px
- `outline: none` everywhere: no visible focus when you tab through the page,
  and the plus and minus "buttons" are links without a target, so the keyboard
  cannot reach them
- fields without a visible label (the placeholder is the label)
- no error state: "Send order" says "Order sent" with an empty cart and no
  name

Then it fixes them. The page you reload has dark text on light, big buttons,
visible focus rings and labels, and it tells you what is missing when you press
"Send order" with an empty cart. Try it with the Tab key.

The review is the point: a skill turns "make it nicer" into a checklist with
numbers. If your agent only polished the colours, ask again: "List every
finding with its number and the rule it breaks, including missing states."
It is a bigger change than you asked for, so look at the diff before you keep
it: the agent may, for example, make the name required.

## Try this tomorrow

Install the skill in the project you are working on, and make it the last step
of every task that adds or changes a screen: "Review this screen with the
ui-ux-pro-max skill and fix what it finds."

## Go deeper

- [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill):
  the skill, its search tool and the rules it draws on (MIT). It can also
  propose a whole design system for a new page.
- [WCAG contrast requirements](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html):
  where the 4.5:1 comes from.

Tried it? Tell us how it went in the [Door 05 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-05).

Skill: [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT).
