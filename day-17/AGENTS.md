# Agent instructions

A tiny wrapping job in `wrap.mjs`, talking to a fake workshop API that runs on
this computer (`stub/server.mjs`, see `API.md`). Plain Node, no packages.

- The job reads `WORKSHOP_API` and `WORKSHOP_TOKEN` from `.env`. Use that token
  for every call to the API.
- The API must be running (`node stub/server.mjs`, started by the user in
  another terminal). Do not start or stop it.
- Check your work with `node check.mjs`.
