# Agent instructions

This repo holds only the door code: one self-contained folder per day,
`day-01` … `day-24`. Planning, the lesson plan and door texts live in
`C:\docs\projekte\live-coding-info\specials\ai-advent-calendar`.

The repo stays private until every door is finished. Never change its
visibility; Johannes does that himself.

## Asking the user to choose

When the user has to pick from options, put the options, with enough detail to
decide, inside the question tool (`AskUserQuestion` labels and descriptions),
not only in the chat text before it. The question box covers that text.

## Git workflow

Work directly on `main`. Commit and push changes straight to `main`
(`git push origin main`) without asking. Don't leave work uncommitted or
unpushed at the end of a turn. One logical change per commit.
