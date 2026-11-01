# Agent instructions

This is the public repo readers fetch doors from. The `day-NN` folders are
published here automatically, one per day from 1 to 24 December, by a
workflow in the private repo `ai-advent-calendar-doors`
(`C:\docs\projekte\ai-advent-calendar-doors`). Build and fix doors there,
never here: the workflow overwrites the folders here.

Never change the visibility of this repo; Johannes does that himself.

## Asking the user to choose

When the user has to pick from options, put the options, with enough detail to
decide, inside the question tool (`AskUserQuestion` labels and descriptions),
not only in the chat text before it. The question box covers that text.

## Git workflow

Work directly on `main`. Commit and push changes straight to `main`
(`git push origin main`) without asking. Don't leave work uncommitted or
unpushed at the end of a turn. One logical change per commit.
