# The Christmas Tree's Complaint

[![Bounty](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)
[![Rank](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/1touhou/christmas-tree-complaint-20261222/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/leaderboard)
[![Reward](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/1touhou/christmas-tree-complaint-20261222/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/leaderboard)

A one-line entry for the make.fun bounty "One Line: The Christmas Tree's Complaint on Christmas Morning": the tree itself, at most 200 characters, complaining after weeks of holding ornaments, lights and a star.

## The entry

> Christmas morning, 6 a.m.: I've held your crooked star and 47 ornaments since Dec. 1, blinked my lights all night, water bowl dry, kids tearing paper at my feet — I'm not the shelf.

181 characters, one line.

## Why it works

- **Voice:** a tired tree keeping receipts — it opens with the exact time and speaks in first person throughout, never narrating.
- **Specificity:** one breathless inventory of concrete grievances — the crooked star, exactly 47 ornaments held since Dec. 1, lights blinked all night, a dry water bowl, kids tearing paper at its feet.
- **Comic timing:** the list builds like a worker listing unpaid overtime, then the last five words reframe the whole scene: for all that holding-up, the family treats it as furniture — a shelf for the presents.

## How to run

Requires Node 22.18 or later (runs TypeScript directly), standard library only, no dependencies.

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. Set `OUTPUT_DIR` to write elsewhere:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

The program is deterministic: every run writes the identical line. It guards that the entry is a single line of 1–200 code points before writing.
