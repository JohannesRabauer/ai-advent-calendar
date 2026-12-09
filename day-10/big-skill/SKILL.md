---
name: wrap-gift-big
description: A complete, careful guide to wrapping a gift order at the workshop. Use when asked to wrap a gift or parcel.
---

# Wrapping a gift: the complete guide

Wrapping a gift well is a craft. This guide explains how to wrap one order from
`orders.csv`, why each step matters, and what to write down afterwards. Read all of
it before you start, and follow the steps in order.

## Background

Parcels leave the workshop in large batches, and the people who unwrap them are
children, so a parcel that looks careless or arrives broken is a bad day for
somebody. That is why the steps below are always the same, for every order,
whatever the gift is and whoever wrote the order.

## Step by step

### 1. Find the order

Open `orders.csv` and look the order up by its `id`. Do not guess. If the id is
not in the file, stop and say so. The columns are `id`, `child`, `age`, `gift`,
`size`, `fragile`, `weight_grams` and `deadline`.

### 2. Choose the paper

The paper depends only on the `size` column. Small gifts get red paper, medium
gifts get green paper and large gifts get gold paper. Never mix them, and do not
pick a paper because it "looks nicer" with the gift. Colour tells the packers
which shelf the parcel belongs on.

### 3. Padding

Look at the `fragile` column. If it says `yes`, the gift gets bubble wrap under
the paper. If it says `no`, it gets no padding at all, because extra padding makes
parcels bulky and the sleigh has limited room. On the slip, write `bubble wrap`
or `none`.

### 4. Ribbon

Every ribbon is silver. The width depends on the age of the child: children under
6 get a wide ribbon, because small hands are clumsy and a wide ribbon is easy to
pull, and everyone else gets a thin one. On the slip, write `silver, wide` or
`silver, thin`.

### 5. The tag

The tag always reads `To <child>, from the workshop. Open on <deadline>.` with the
child's name and the deadline from the order. The deadline is written
`DD.MM.YYYY`, with a dot between the parts and two digits for the day and month.
Do not add greetings, emoji or anything else.

### 6. The weight

Take `weight_grams`, divide by 1000, and write the result in kilograms with one
decimal, followed by ` kg`, for example `0.9 kg`. Round normally.

### 7. The label

The address label goes on the bottom of the parcel, never on the lid, because the
lid is the part the child sees first. On the slip write `bottom`.

### 8. The ship-by date

Parcels must leave two days before the deadline. Work out the date two days before
`deadline` and write it as `DD.MM.YYYY`. Be careful when the deadline is in the
first days of a month.

### 9. The slip

Write the slip to `wrapped/order-<id>.txt`. It has exactly these lines, in this
order, and nothing else: `Order`, `Child`, `Paper`, `Padding`, `Ribbon`, `Tag`,
`Weight`, `Label`, `Ship by`. Each line is `Name: value`. For example
`Paper: green`, `Padding: none`, `Ribbon: silver, wide`, `Label: bottom`,
`Weight: 0.9 kg`.

### 10. The log

Add one line `<id>,wrapped` to `wrapped/log.csv`. Do not rewrite the file; append.

## Common mistakes

- Using the wrong date format. It is always `DD.MM.YYYY`.
- Writing the weight in grams.
- Forgetting the log line.
- Adding extra lines to the slip.
- Wrapping more than one order at a time. One order per run.

## When something is unclear

Ask. A wrong parcel costs more than a question.
