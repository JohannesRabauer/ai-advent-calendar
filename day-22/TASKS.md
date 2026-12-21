# Tasks

Five tasks for the workshop code in `src/workshop`. Each one has a check: `node check.mjs <number>`.

1. **Heavy gifts.** Add a method `isHeavy()` to the `Gift` record. It is `true` when the gift weighs
   more than 2000 grams, and `false` at 2000 and below.

2. **Empty list.** Add `isEmpty()` to `NiceList`. It is `true` when no child is on the list.

3. **Size labels.** Add a method `label()` to the `Size` enum. It returns the name in lower case:
   `"small"`, `"medium"`, `"large"`.

4. **Total weight.** `Workshop.main` should print one more line at the very end: `Total: 6500 g`,
   the weight of all five gifts together. Compute it from the gifts, do not hard-code the number.

5. **Fewest trips.** Add `SleighPacker.pack(List<Gift> gifts, int capacityGrams, int maxGifts)`. It
   returns the trips as a `List<List<Gift>>` with the **fewest possible trips**. A trip carries at most
   `capacityGrams` grams and at most `maxGifts` gifts. Every gift is in exactly one trip. A gift
   heavier than the capacity throws an `IllegalArgumentException`. No gifts gives an empty list.
   The order of the gifts inside a trip does not matter.

Done when `node check.mjs` prints `PASS` for all five tasks.
