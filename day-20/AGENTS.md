# Agent instructions

A small Java workshop in `src/workshop`: gifts, and a sleigh with a load
limit. No build tool. Run it with a JDK 21:

```bash
javac -d out -sourcepath src src/workshop/Workshop.java
java -cp out workshop.Workshop
```

`change.diff` is an open change that is not merged yet; `PR.md` is its
description. `src/` is the code before the change. Do not apply the diff or
edit `src/` unless the user asks for it.

The door skill `explain-it-back` (in `.agents/skills`, `.claude/skills` and
`.bob/skills`) quizzes the user about a change before they merge it.
