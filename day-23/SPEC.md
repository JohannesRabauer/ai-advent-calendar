# sortForSleighRoute

`SleighRoute.sortForSleighRoute(List<Gift> gifts, LocalDate today)` in `src/workshop/SleighRoute.java`
returns the gifts in the order they go onto the sleigh. It returns a new list and does not change
the list that is passed in.

Compare two gifts with these rules, in this order. The first rule that tells them apart decides.

1. **Overdue first.** A gift is overdue when its deadline is before `today`. Overdue gifts come before
   all others. A deadline on `today` is not overdue.
2. **Earlier deadline first.**
3. **Fragile last.** Within the same deadline, a gift whose name starts with `FRAGILE` (capital
   letters, exactly like that) comes after all gifts that are not fragile. This rule does not apply to
   overdue gifts: they are not moved to the back.
4. **Heavier weight class first.** The weight class is `weightGrams / 250`, rounded down. So 249 g and
   250 g are in different classes, 250 g and 499 g are in the same one.
5. **Larger size first:** `LARGE`, then `MEDIUM`, then `SMALL`.
6. **Lighter gift first**, by the exact weight in grams.
7. **Id in natural order.** An id is letters followed by a number, like `g2` or `g10`. Compare the
   letters first (a shorter prefix comes first if one is the start of the other), then the number as
   a number of any length, so `g2` comes before `g10` and before `g99999999999999999999`. If the numbers are equal, compare the whole ids as text
   (`g007` before `g7`). An id without a number comes after all ids that have one, and ids without a
   number are compared as text.

Gifts that no rule can tell apart keep the order they had in the list that was passed in.

**Speed.** The list can be long. Sorting 200,000 gifts has to take well under two seconds.
