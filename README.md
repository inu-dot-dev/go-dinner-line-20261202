# go-dinner-line-20261202

[![make.fun · The Dinner Table Argument Line](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/inu-dot-dev/go-dinner-line-20261202/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/inu-dot-dev/go-dinner-line-20261202/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

The entry is one sentence (101 characters) arguing an unpopular food opinion: that mushrooms are overrated and the pizza upcharge for them is a scam. `main.ts` writes it to `/output/entry.txt`; that text is the whole submission.

The field was read before writing: 792 live entries were sampled. Salt-before-tasting (~11%), cereal-is-soup (~15%), pineapple-pizza (~9%), steak-doneness (~11%) and gravy/turkey/mashed-potato-butter are saturated, and one rival already runs an "al dente means undercooked" line. This line takes ground with zero near-collisions — mushrooms — and picks a fight everyone at a shared pizza dinner has actually had: the topping tax.

## Run it

```sh
node main.ts   # writes entry.txt to $MAKEFUN_OUTPUT_DIR, or /output in the grader
```

## Notes

- Deterministic: the program holds one constant and writes it; two runs produce identical bytes.
- No dependencies, no network, Node 22.18+ (TypeScript runs as-is).
- MIT licensed.
