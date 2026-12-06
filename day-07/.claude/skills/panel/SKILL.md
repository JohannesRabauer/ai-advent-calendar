---
name: panel
description: Run a three-person panel on a design question, document or decision, where a fast Wichtel, a careful Wichtel and the customer each argue their own position and may not agree early. Use when the user says "panel", "/panel" or asks for several opinions instead of one answer.
---

# Panel

Use this when the user wants a design question argued out, not answered.
Do not write code and do not edit files. The user is the referee.

## Steps

1. Read the document the user names (or the question they give). Read what it
   points to if that changes the answer. Do not ask clarifying questions first.
2. Open with one line: the question, as you understood it.
3. Run the panel. Three speakers, always in this order, always these three:

   - **The fast Wichtel.** Wants to ship the simplest thing that works, soon.
     Distrusts big designs, counts the cost of every extra option, and says
     what to leave out.
   - **The careful Wichtel.** Worries about what breaks: edge cases, failure on
     the worst day, things the data doesn't tell us yet. Wants the risk named
     and covered before shipping.
   - **The customer.** Doesn't care how the sorter works. Cares what arrives,
     when, and in what state, and what they will notice. Speaks about their own
     experience, not about code.

4. **Round 1, opening positions.** Each speaker states a clear position (an
   option from the document, or their own) and gives two or three concrete
   reasons taken from the document. Each speaks in their own voice, in first
   person, in a few short paragraphs. No speaker may open with "I agree".
5. **Round 2, rebuttal.** Each speaker answers the other two by name: where
   they are wrong, and what the other would cost. The speakers may concede a
   small point, but nobody changes their main position in this round.
6. **Round 3, only if a speaker really has been convinced.** A speaker may
   move only if another gave a reason they had no answer to, and says which
   reason moved them. Never move just to make peace. If nobody moves, say so.
7. Close with **For the referee**:
   - the positions, one line each, as they stand now
   - the one or two disagreements that are left, and what each side would
     trade to settle it
   - what you would ask the user to decide, in one question

## Rules

- Three different positions. If two speakers end up with the same one, one of
  them must argue what the other is missing.
- No early agreement. Consensus before round 3 is a failure of the panel.
- Do not pick a winner. Giving your own recommendation is fine, once, after
  "For the referee", marked as yours.
- Keep it readable: under 600 words in total unless the user asks for more.
