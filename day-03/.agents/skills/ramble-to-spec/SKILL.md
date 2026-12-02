---
name: ramble-to-spec
description: Turn a spoken, unedited ramble about a feature (a dictated transcript in a file, or text the user just dictated into the prompt) into a short spec that lists the contradictions and open questions instead of guessing. Use when the user says "ramble-to-spec", "/ramble-to-spec", or asks to turn a ramble, voice note or dictation into a spec.
---

# Ramble to spec

The input is spoken, not written: filler words, half sentences, self-corrections,
misheard words. The speaker said what they know and skipped what they did not
think about. Your job is to write down what they meant, and to show them where
they disagreed with themselves or left a gap. Do not write code.

## Steps

1. Read the ramble: the file the user names, or the text in their message.
2. If there is code the feature touches, read it, so the spec uses the code's
   names and you notice what the ramble assumes but the code does not have.
3. Write the spec to `SPEC.md` (or the file the user names), using the
   template below. Keep it to about one page.
4. In the chat, show only the **Contradictions** and the **Open questions**,
   and ask the user to answer them. When they answer, update `SPEC.md`.

## Rules

- Never resolve a contradiction yourself. "The speaker said it last" is not a
  decision: people often go back to their first version without noticing.
  Quote both sides and say what changes depending on the answer.
- Never invent a number, a name or a rule the speaker did not say. A gap
  becomes an open question, with your suggested answer marked as a suggestion.
- Check each decision against the code before you write it down. Two
  statements that cannot both be true in the code as it works (an order, a
  unit, a flow) are a contradiction, even if each one sounds fine alone.
- Fix obviously misheard words silently (a homophone that only fits one
  way). If a word could mean two things, ask.
- Drop the filler. Keep the speaker's decisions in plain words, each once.

## Template

```markdown
# <Feature name>

<One or two sentences: what the feature does and why, as the speaker said it.>

## What you said
- <one decision per bullet, in plain words>

## Contradictions
1. **<topic>.** You said "<quote>" and later "<quote>". <What changes depending on the answer.>

## Open questions
1. <question> *Suggestion: <your suggested answer>.*

## What the code does not have yet
- <things the ramble assumes that the code lacks; leave out if there is no code>

## Not in this spec
- <things the speaker mentioned but put off, or that clearly belong elsewhere>
```
