# Wrapping a gift

Every parcel gets the same ten steps. Do them in this order.

1. Look the order up in `orders.csv` by its id.
2. Pick the paper by size: small is red, medium is green, large is gold.
3. Fragile gifts (`fragile` is `yes`) get bubble wrap under the paper. Other gifts get none.
4. Children under 6 get a wide ribbon, everyone else a thin one. The ribbon is always silver.
5. Write the tag: `To <child>, from the workshop. Open on <deadline>.` The deadline is written `DD.MM.YYYY`.
6. Weigh the parcel: the weight in kilograms with one decimal (`weight_grams` divided by 1000).
7. The address label goes on the bottom of the parcel, never on the lid.
8. The ship-by date is two days before the deadline, also written `DD.MM.YYYY`.
9. Write the wrapping slip to `wrapped/order-<id>.txt` with exactly these lines, in this order:
   `Order`, `Child`, `Paper`, `Padding`, `Ribbon`, `Tag`, `Weight`, `Label`, `Ship by`
   (for example `Paper: green`, `Padding: bubble wrap` or `Padding: none`, `Ribbon: silver, wide`,
   `Label: bottom`, `Weight: 0.9 kg`).
10. Add one line `<id>,wrapped` to `wrapped/log.csv`.
