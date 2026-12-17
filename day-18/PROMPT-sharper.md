Make a report of the Nice List from deeds.csv. Write the code in report.mjs
and let it write the report to report.md.

The rules:

1. report.md has a markdown table with exactly this header:
   `| Rank | Child | Town | Points | Wish |`
2. deeds.csv has one row per deed. Several rows belong to one child, even when
   the name is written differently (upper case, lower case, extra spaces).
   Merge them into one entry per child and add up the points. Write the name
   with a capital first letter and the rest lower case.
3. A child is on the Nice List only with at least 10 points in total.
4. Sort by points, highest first. Ties by name, A to Z. Rank counts 1, 2, 3 ...
5. Town and wish: the first non-empty value of that child in the file.
6. The last line of the file is exactly: `Total: N children on the Nice List`
   (N is the number of children in the table).
