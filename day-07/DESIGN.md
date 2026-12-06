# Design question: the gift sorter

The gift sorter decides in which order the gifts are loaded onto the sleigh.
Today `WeightSorter` puts the heaviest gift first. We have to decide what the
sorter does on the 24th.

## What we know

- About 5,000 gifts. Loading takes 6 hours and can't be redone.
- Each gift has a weight, a size (small, medium, large) and a deadline: the
  22nd, the 23rd or the 24th of December.
- The sleigh is loaded bottom to top and unloaded top to bottom. What goes on
  last comes out first.
- Some gifts are fragile (a glass bauble, a music box). The code doesn't know
  which yet.
- Last year 40 gifts arrived late and 12 arrived broken.

## Options on the table

1. **Keep weight first.** Heavy gifts at the bottom. Add one rule on top, for
   example "deadline wins when it is the 24th".
2. **Deadline first.** Everything due on the 22nd goes on last, so it comes out
   first. Weight only breaks ties.
3. **Several sorters, switchable.** Weight, deadline and fragile each get a
   sorter, and a setting picks or combines them per day.

## The question

Which option do we build for this year, and what do we leave out?
