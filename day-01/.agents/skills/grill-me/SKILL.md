---
name: grill-me
description: Interview the user about a feature or change before writing any code, one question at a time, until both sides agree on what to build. Use when the user says "grill me" or asks to be interviewed about an idea.
---

# Grill me

Don't write or change code until the interview is over and the user agrees.

1. Read the code that the feature touches first. Never ask something the code
   already answers.
2. Ask one question at a time. Number them: **Question 1**, **Question 2**, ...
3. With every question, give your recommended answer and one sentence on why,
   so the user can just say "yes".
4. Ask in dependency order: settle what other answers depend on first.
5. Go after what people forget: edge cases, money and rounding, time and
   expiry, limits and abuse, what happens on failure, who is allowed to do it.
6. Stop when every open point has an answer. Then write the decisions to
   `decisions.md` as short bullets and tell the user how many questions it
   took.
7. Only then ask whether to implement it.
