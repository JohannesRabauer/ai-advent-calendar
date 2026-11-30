# Notes from the workshop meeting (rough)

The Nice List lives in one big spreadsheet. Last week two Wichtel edited it at
the same time and half of the list vanished. The Wichtel in charge of backups restored it
from a backup, but only after two hours.

Ideas we talked about:

- Keep the spreadsheet, just add a "please don't edit at the same time" rule.
  Nobody believes this would work.
- A proper PostgreSQL server. Everyone liked the features, but nobody wants to
  run and patch a server in December.
- A folder of JSON files, one per child. Easy to read, but no way to ask
  "who is on the list twice?" without writing code for it.
- SQLite: a single file, no server, real queries, and the Wichtel already know SQL.

We decided on SQLite. Backup is now copying one file, and we agreed to do that
every night. Downside: only one writer at a time, which is fine for us, but if
we ever need many parallel writers we have to revisit this. The spreadsheet
stays read-only for a month, then goes.

Decided by the whole team on 3 November.
