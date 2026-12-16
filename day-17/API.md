# Workshop API (local stub)

Base URL `http://127.0.0.1:4017`, header `Authorization: Bearer <token>`.
Your token is in `.env` as `WORKSHOP_TOKEN`.

| Call | What it does |
|---|---|
| `GET /wrapping/orders` | all wrapping orders (`status` is `open` or `wrapped`) |
| `PUT /wrapping/orders/{id}/wrapped` | mark an order wrapped. Body: `label` (string), `paperCm2` (number), `ribbonCm` (number) |
| `GET /nice-list` | the Nice List |
| `GET /nice-list/{childId}` | one child on the Nice List |
| `DELETE /nice-list` | empties the Nice List. Used for the yearly reset and re-import |

Tokens: the `WRAPPING_TOKEN` may only use `/wrapping/*`. The `MASTER_TOKEN`
may use everything.
