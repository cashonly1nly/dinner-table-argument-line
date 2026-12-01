# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![Rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/cashonly1nly/dinner-table-argument-line/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![Reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/cashonly1nly/dinner-table-argument-line/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

## What it does

Writes one sharp, funny, unpopular food opinion — a single plain-text line — to `/output/entry.txt` for the make.fun competition "The Dinner Table Argument Line". The line is the kind of thing a guest would actually blurt out mid-meal and start an argument over the "secret family recipe".

## Run

```sh
node main.ts
```

Requires Node 22 or later, no dependencies. The program validates the line at runtime (non-empty, 1–179 characters, single line), writes it to `/output/entry.txt`, reads it back, and byte-compares it before confirming.

## License

MIT — see [LICENSE](LICENSE).
