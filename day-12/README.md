# Door 12: Recipe, not edit

**~15 min · any agent with a paid plan · JDK 21, first run downloads about 2 minutes of dependencies**

Forty station classes call an old in-house method, `Gift.wrap(String)`. The new
one is `Gift.wrap(Paper)`. The agent could edit forty files by hand. You ask it
for something better: a recipe that does the change, a test for the recipe, and
one run that changes all forty files.

The project is a Maven project with the Maven Wrapper, so you only need a JDK
(21 or newer) and Node (for `npx`). Nothing is installed globally.

## 1. Get the folder

```bash
npx degit JohannesRabauer/ai-advent-calendar/day-12 day12
```

```bash
cd day12
```

Optional, so you can see the diff afterwards (needs git):

```bash
git init
```

```bash
git add .
```

## 2. Ask for the recipe

Open the expander for your agent and run the command. The prompt is the same
everywhere:

> Migrate every Gift.wrap(String) call to Gift.wrap(Paper). Do not edit the files by hand: write an OpenRewrite recipe with a test, then run it.

<details>
<summary><b>Claude Code</b></summary>

```bash
claude "Migrate every Gift.wrap(String) call to Gift.wrap(Paper). Do not edit the files by hand: write an OpenRewrite recipe with a test, then run it."
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex "Migrate every Gift.wrap(String) call to Gift.wrap(Paper). Do not edit the files by hand: write an OpenRewrite recipe with a test, then run it."
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

```bash
copilot -i "Migrate every Gift.wrap(String) call to Gift.wrap(Paper). Do not edit the files by hand: write an OpenRewrite recipe with a test, then run it."
```

</details>

<details>
<summary><b>IBM Bob</b></summary>

```bash
bob -i "Migrate every Gift.wrap(String) call to Gift.wrap(Paper). Do not edit the files by hand: write an OpenRewrite recipe with a test, then run it."
```

</details>

<details>
<summary><b>Any other agent</b></summary>

Open this folder as the project and send:

```text
Migrate every Gift.wrap(String) call to Gift.wrap(Paper). Do not edit the files by hand: write an OpenRewrite recipe with a test, then run it.
```

</details>

Be patient: the first Maven run downloads OpenRewrite (about 2 minutes on a
normal connection), and the agent runs Maven a few times. Your agent may ask
for permission to run `./mvnw`. Say yes, it only builds this folder.

## You should see

- A new class in `recipes/src/main/java` (a Java recipe, for example
  `WrapWithPaper`) and a test next to it in `recipes/src/test/java`, written
  with OpenRewrite's `RewriteTest`.
- The test passes before the recipe touches anything.
- One `rewrite:run` changes all 40 station files. Each `Gift.wrap(...)` call
  now reads `Gift.wrap(Paper.of(...))`, with the import added.
- `Ribbon.wrap(...)`, which looks the same but is a different method, is left
  alone.

Check it yourself:

```bash
node check.mjs
```

It counts the calls that are left, and whether a recipe and a test are still
there. With git: `git diff --stat` shows the 40 files.

Agents sometimes miss a form of the call: four stations use a static import
(`wrap("...")` without `Gift.`), and one agent in our tests left those four
alone while saying it was done. If `check.mjs` reports calls that are left, tell
the agent: "node check.mjs says calls are left. Extend the recipe and its test
for those, and run it again." That is the point of a recipe: you fix the recipe
once and run it again.

The recipe stays in the folder. The next time the API changes, you change a
recipe, you don't edit forty files again.

If your agent edited the files by hand anyway, or gave up on the recipe, tell it:
"Revert the station files, then do it with a recipe and a test." Run
`git checkout .` first if you did the optional git lines.

## Try this tomorrow

When you need the same change in many places, don't ask for the edit. Ask for
the repeatable transformation: a script, a codemod or a recipe, plus a test
that proves it. Then review the recipe and its test, not forty diffs.

## Go deeper

- [OpenRewrite docs](https://docs.openrewrite.org/): writing your own recipe,
  and the long list of ready-made recipes for Java, Spring and more.
- [Writing a Java refactoring recipe](https://docs.openrewrite.org/authoring-recipes/writing-recipes)
  and [testing recipes](https://docs.openrewrite.org/authoring-recipes/recipe-testing).
- For a rename or a simple signature change, a ready-made recipe such as
  `ChangeMethodName` is enough. Here the argument changes type, so the recipe
  needs Java code.

Tried it? Tell us how it went in the [Door 12 discussion](https://github.com/JohannesRabauer/ai-advent-calendar/discussions/categories/door-12).
