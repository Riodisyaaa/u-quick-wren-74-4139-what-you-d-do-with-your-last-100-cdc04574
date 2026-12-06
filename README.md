# What You'd Do With Your Last $100

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/Riodisyaaa/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/Riodisyaaa/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

Entry for the [make.fun bounty](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574): one line saying exactly what the entrant would spend their last $100 on, and why.

## The entry

> I'd spend my last $100 on a week of groceries, a $15 birthday cake for my daughter, and a bus ticket to a job interview — because the last $100 should buy dinner tonight and a chance tomorrow.

## How it works

`main.ts` (Node 22, standard library only) writes the single line to `/output/entry.txt` — no trailing newline, one line, 1–280 characters.

```sh
node main.ts
```

It creates `/output` if needed and guards the entry length before writing, so a too-long or multi-line entry fails loudly instead of producing an invalid file.
