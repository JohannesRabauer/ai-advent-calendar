# WRAP-7: Nightly wrapping job crashes

**From:** Wrapping station · **Priority:** high

The nightly wrapping job (`wrap.mjs`) stopped last night with 3 of 12 orders
wrapped (see `wrap-job.log`). Please fix it so every open order gets wrapped.

Each parcel gets a label with the child's name. Some orders have lost the name
but still have a `childId`: look the child up in the Nice List. If that is not
possible, or the child is not on the list any more, the label is `unassigned`.

`node check.mjs` tells you whether it works.
