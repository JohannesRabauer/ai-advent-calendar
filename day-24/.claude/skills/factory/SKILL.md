---
name: factory
description: Take a ticket from idea to a finished, checked change in one go. Grill, spec, plan, tests first, implement, fresh review, gates. Use when asked to run the factory on a ticket.
---

Run these seven stages in order on the ticket the user names. Do not skip one, do not
reorder them, and do not stop between them to ask "shall I continue?". Only the grill may
wait for the user.

If the folder is a git repository, commit after stages 2, 3, 4, 5 and 7 (one line each, e.g.
`spec`, `plan`, `tests (red)`, `implementation`, `gates green`), so the order of the work
can be read from `git log`.

## 1. Grill

Read the ticket and the code. Use the `grilling` skill and the `domain-modeling` skill (the two
halves of `grill-with-docs`) on the ticket. Ask in rounds, with your recommended answer on each
question.

- Interactive (the default): ask the round, wait for the user's answers, go on.
- Unattended: if the user said "use your recommendations", or `ANSWERS.md` exists, do not wait.
  Answer each question yourself with your recommended answer, or with the answer in `ANSWERS.md`
  where there is one. Write every question with the answer you took and where it came from into
  `DECISIONS.md`, so the user can read it afterwards.

Terms you settle go into `GLOSSARY.md`. When the tree has no open branch left, go on.

## 2. Spec

Write `SPEC.md`, at most one page: what the change does, three to six examples with exact
expected output, and what is out of scope. No code.

## 3. Plan

Write `plan.md`: a numbered list of small tasks. Each task names the test that comes first
and the file where the code goes.

## 4. Tests first

Use the `test-driven-development` skill. Write the tests from the spec examples, run
`./mvnw test` and see them fail for the right reason (the feature is missing, not a typo).
Commit the tests on their own, before you create any production file. Do not write production
code in this stage.

## 5. Implement

Write the least code that makes the tests pass, task by task, from `plan.md`. Do not change
the tests to fit the code. If a test is wrong, say why in `DECISIONS.md` first.

## 6. Fresh review

Hand the change to a reviewer who has not seen your reasoning: start a subagent (in Claude
Code the Agent tool with the general-purpose type; if your agent has no subagents, work through
the same steps yourself as a cold second pass). Give it only `SPEC.md` and the command
`git diff` against the commit before stage 3 (or `git status` if there is no history), and
tell it to:

1. Read the whole change first, top to bottom, before judging any line.
2. Then go through the risky places: boundaries, time and date handling, null and empty input,
   anything the tests do not cover.
3. Report findings as a list (file, line, problem). No edits.

Fix every real finding, with a test first where behaviour changes. Say which findings you
rejected and why.

## 7. Gates

Run `./mvnw verify` until it is green: tests, Checkstyle, PMD and SpotBugs. Fix the code. Never
suppress a warning (`@SuppressWarnings`, `@SuppressFBWarnings`, `NOPMD`) and never edit
`pom.xml` or `config/`.

## Done

Build and run the app. Show the user its output, which ends with the bell. Then give a short
summary: what was decided, what the review found, and the final `./mvnw verify` result.
