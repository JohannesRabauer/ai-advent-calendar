# Agent instructions

This is the public repo readers fetch doors from. The `day-NN` folders are
published here automatically, one per day from 1 to 24 December, by a
workflow in the private repo `ai-advent-calendar-doors`
(`C:\docs\projekte\ai-advent-calendar-doors`). Build and fix doors there,
never here: the workflow overwrites the folders here.

Never change the visibility of this repo; Johannes does that himself.

## Linked repos and places

This repo is one of several that make up the calendar. A change that touches
one of these usually needs a matching check or change in the others. Before
you finish, go through the list and say which ones you checked.

| What | Where | Relation |
|---|---|---|
| Door code, `day-01` … `day-24`, plus the calendar site in `site/` and the publish workflow | private repo `JohannesRabauer/ai-advent-calendar-doors`, local `C:\docs\projekte\ai-advent-calendar-doors` | **Source of truth.** Its workflow `.github/workflows/publish-doors.yml` copies each due door here at 00:00 German time on 2026-12-NN, so anything edited in `day-NN` here is overwritten. Door READMEs, skills, hooks and the site texts are changed there. |
| The website | repo `JohannesRabauer/website`, local `C:\docs\projekte\website` | Served at rabauer.dev. The same workflow commits the built site into its `public/advent/` and `public/advent-1/` … `advent-24/` (deploy key secret `WEBSITE_DEPLOY_KEY`). Never edit those folders by hand; they are build output. Door URLs are rabauer.dev/advent-N. |
| Old GitHub Pages address | branch `gh-pages` of this repo | Only forwards to rabauer.dev/advent. The workflow force-pushes it. |
| Planning, lesson plan, door texts, per-door test results (`door.md`), video scripts, marketing | `C:\docs\projekte\live-coding-info\specials\ai-advent-calendar` | Where texts are decided first; `site/content/doors.json` in the doors repo follows them. Test results of a door go to `doors/NN-slug/door.md` there. |
| Discussions | this repo's GitHub Discussions, category `door-NN` | Every door README links to its category. |

What lives in this repo itself and is not overwritten: this `AGENTS.md`, the
root `README.md`, its banner in `assets/` (`banner.jpg`, rendered from the
site's `og-site.jpg` and XDEV sticker) and `.claude`/`.bob` settings. Changing the list of
supported agents (root `README.md`) also means changing the "About this
calendar" text in `site/build.mjs` and the agent expanders in the door
READMEs, all in the doors repo.

Supported agents: Claude Code is the reference. GitHub Copilot CLI, Codex and
IBM Bob are expected to work but have mostly not been tested end to end (Codex
and Bob never; the headless Bob login hangs on Johannes' machine).

## Asking the user to choose

When the user has to pick from options, put the options, with enough detail to
decide, inside the question tool (`AskUserQuestion` labels and descriptions),
not only in the chat text before it. The question box covers that text.

## Git workflow

Work directly on `main`. Commit and push changes straight to `main`
(`git push origin main`) without asking. Don't leave work uncommitted or
unpushed at the end of a turn. One logical change per commit.
