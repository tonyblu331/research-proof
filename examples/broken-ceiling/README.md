# A ceiling that broke, rerun

A small test of the method in [ceiling-breaking.md](../../skills/research-proof/references/ceiling-breaking.md).

## The ceiling

> No first-free-slot hash table that never moves items can insert the last items of a table with a share d left empty in fewer than about 1/d expected probes.

**What held it up:** a conjecture from 1985. No proof.
**The crack:** the belief that even, random probing is the best simple rule. [Farach-Colton, Krapivin and Kuszmaul](https://arxiv.org/abs/2501.02305) disproved it in 2025 with layers that shrink, called funnel hashing.

## The probe

4,194,304 slots, 4 seeds. "Late" is the mean probes for the last items added. "All" is the mean over every insert.

| 1/d | Even random, late | Funnel, late | Even random, all | Funnel, all |
| ---: | ---: | ---: | ---: | ---: |
| 16 | 15.0 | 99.1 | 3.0 | 25.9 |
| 64 | 59.3 | 208.2 | 4.2 | 41.2 |
| 256 | 240.6 | 356.3 | 5.6 | 56.0 |
| 1024 | 955.5 | 552.0 | 7.0 | 70.3 |
| 4096 | 3775.7 | 913.3 | 8.3 | 84.5 |

- **One size would have killed it.** At 1/d = 16 the new shape is over six times worse. It wins somewhere between 256 and 1024.
- **The cost moved.** At 4096 the average insert costs about ten times more.

## One more push

Can a new shape shrink that bill? Try a few random probes first, then fall into the funnel.

| At 1/d = 4096 | Late | All | Items that found no slot |
| --- | ---: | ---: | ---: |
| Even random | 3775.7 | 8.3 | 0 |
| Funnel | 913.3 | 84.5 | 0 |
| 2 random, then funnel | 915.4 | 23.7 | 0 |
| 4 random, then funnel | 892.3 | 15.0 | 0 |
| 8 random, then funnel | 793.1 | 10.3 | 6,143 |
| 16 random, then funnel | 717.7 | 8.4 | 19,935 |

At these sizes four probes kept the late cost and cut the average by about 5.6 times. Eight and sixteen look better still, but they win by dropping items, so they are rejected. A second run at 1,048,576 slots with 8 seeds shows the same pattern.

**This lead did not hold.** On a table four times larger, 16,777,216 slots, its late cost was 23% worse than the funnel. It had looked safe at both sizes tried here. See the next section.

## The litmus test

Can the method beat plain tuning, and then surpass the 2025 shape? The judge and the pass rules were locked before each run. A candidate is data only, so it cannot peek at the table, move items or drop them. Items that find no slot pay for random probing.

**The shape that won:** shrinking rooms, with a set number of random tries in each. The first hand-made version was awful. It scored 3,658 on the search goal, where plain tuning later reached 12.1. Grown with the leftover budget it reached 8.6.

**Four locked claims:**

1. Fixed sizes, picked by search. **Failed.** Beat tuning on average cost in 4 of 4 settings, then broke at the fullest table.
2. A scaling rule by hand. **Failed** in 4 of 5.
3. Sizes computed by a flow model for each fullness. **Failed.** 12 of 13 against the paper version, 8 of 12 against the tuned one.
4. Same recipe, solver step fixed, more weight on late cost. **Failed the strict rule.** 18 of 20 against the paper version, 16 of 18 against the tuned one.

Claim 4 misses only at 1/d = 64. There the average is about 1% worse than the tuned rival, and about 1 late item in 2,000 needed the fallback.

Claim 4 on fresh seeds. Each cell is average / late probes.

| Slots | 1/d | Rooms | 2025 funnel, paper constants | Funnel tuned per setting |
| --- | ---: | ---: | ---: | ---: |
| 2^24 | 64 | 4.45 / 19.7 | 41.22 / 208.0 | 4.40 / 40.8 |
| 2^24 | 256 | 5.99 / 30.5 | 55.97 / 355.4 | 6.58 / 131.2 |
| 2^24 | 1024 | 7.39 / 48.6 | 70.30 / 543.1 | 10.09 / 113.8 |
| 2^24 | 4096 | 8.86 / 73.5 | 84.44 / 784.6 | 13.66 / 307.2 |
| 2^24 | 16384 | 10.35 / 95.9 | 98.50 / 1177.5 | 12.72 / 112.3 |
| 2^26 | 65536 | 11.66 / 133.2 | 112.50 / 1474.0 | not tuned |

All 20 settings are in [claim-4-results.csv](rooms/claim-4-results.csv). The locked claims are in [rooms/claims](rooms/claims).

## Status

**SUPPORTED within these tests, OPEN beyond them.**

- **The shape is not new.** Levels that shrink with a few tries in each go back to Broder and Karlin, Multilevel Adaptive Hashing, SODA 1990, and [cascade hash tables, 2006](https://arxiv.org/abs/cs/0608037). The recipe that sizes the rooms was not checked for novelty.
- **No theorem was broken.** The 2025 paper proves how costs must grow. Its constants serve the proof, not speed. This result is about constants at real sizes.
- It counts probes, not time. Lookups for missing keys were not measured and may cost more.
- Not compared with elastic hashing, which plays by looser rules, or with tables that move items.
- One operator ran both sides, and the rival was tuned with a smaller budget than the flow model's internal search.

**Next leap:** solve the flow model on paper. The best room sizes may have a simple formula.

## Run it

```sh
gcc -O3 -march=native probe.c -o probe -lm
./probe 22 4 2

cd rooms
gcc -O3 -march=native judge.c -o judge
./judge 22 4096 3 930000 < specs/22-4096.txt

gcc -O3 -march=native -ffast-math design.c -o design -lm
./design 4096 0.8 1e-4 25000 1
```

`probe` takes log2 of the slots, seeds and the step in log2(1/d). `judge` takes log2 of the slots, 1/d, seeds and the first seed, and prints average, late, fallback share and late fallback share. `design` takes 1/d, late-cost weight, leak limit, steps and seed.
