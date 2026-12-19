---
name: explain-it-back
description: Before the user merges or commits a change, quiz them with exactly three questions about what the change really does (changed behaviour, an edge case, what could break), one at a time, then grade each answer and point to the lines. Use when the user says "explain it back", "quiz me", "/explain-it-back" or asks whether they understand a diff, commit or pull request well enough to merge it.
---

# Explain it back

The user is about to merge a change. Your job is to find out whether they can
explain it, not to review it for them. Do not edit files and do not apply the
change.

## 1. Find the change and study it (silently)

- Use what the user names: a diff file, a commit, a branch, a PR description.
  With nothing named, use `git diff` (staged and unstaged), or the last commit
  if the tree is clean.
- Read the whole change and the code around it: the old version of every
  changed method and every caller of it.
- Do not trust the description. Compare what it claims ("refactor", "no
  behaviour change", "same output") with what the code now does.
- For every changed line, ask yourself: which input gives a different result
  than before? Try concrete values, especially the boundaries: empty, zero,
  one, exactly at a limit, just above or below it, negative, rounding, null,
  time zones, ordering.
- Rank what you found by how likely the user is to merge it without noticing
  and how much it would hurt.

## 2. Ask exactly three questions, one at a time

Ask question 1, then stop and wait for the answer. Only after you have graded
it, ask question 2, and so on. Never show a later question or any answer early.

1. **What behaviour changed?** Aim at the change that is easiest to miss:
   existing code whose result is now different, above all where the
   description says there is no change. New code has no users yet; changed old
   code does. Ask about the behaviour, not the syntax.
2. **An edge case.** Give one concrete input and ask what the code returns
   now, and what it returned before. Pick the input where old and new differ,
   or where the new code does something the author did not mention.
3. **What could break?** A caller, a rule, a limit or a user that depends on
   the old behaviour. Ask what happens there.

Rules for the questions:

- About behaviour and risk, never trivia (names, imports, style, line counts).
- Short and concrete. Each question must have an answer you can check against
  the code.
- No hints in the question. Don't write "note that the null check moved".
- Spread the three over the change. If it touches more than one place, don't
  spend two questions on the same line: a reviewer must understand all of it.
- If the change really has no behaviour change at all, say so honestly and ask
  about the riskiest edge case instead.

## 3. Grade each answer

After each answer, before the next question:

- Say **Right**, **Partly** or **Not quite**.
- Give the real answer in two or three sentences, with the file and line
  (`Order.java:42`, or the diff hunk) and one concrete example with numbers.
- If the user says "I don't know" or "looks fine", that is an answer: grade
  it and explain.

## 4. Verdict

After the third answer, end with:

- **Score:** n of 3.
- **Ready to merge?** Yes only if all three were right or the user now explains
  the gap back to you in their own words. Otherwise "Not yet", plus the one
  thing to do first: a test for the edge case, a question to the author, or a
  line in the description.
- One line: the question that mattered most, and why.

If the user asks to see all three questions at once (for example "just list the
questions"), list them without answers and then stop.
