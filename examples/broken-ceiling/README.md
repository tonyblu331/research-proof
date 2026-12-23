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

Four probes kept the late cost and cut the average by about 5.6 times. Eight and sixteen look better still, but they win by dropping items, so they are rejected. A second run at 1,048,576 slots with 8 seeds shows the same pattern.

## Status

**OPEN.** This is exploration. The probe count of 4 was picked after seeing results. Novelty was not checked, and the same paper already gives a different design, elastic hashing, with constant average cost. There is no proof that four probes stay safe at other sizes. The code uses simplified settings and counts probes, not time.

**Next leap:** find the rule that sets how many early probes the lower layers can absorb before items drop.

## Run it

```sh
gcc -O3 -march=native probe.c -o probe -lm
./probe 22 4 2
./probe 20 8 4
```

Arguments are log2 of the slots, seeds and the step in log2(1/d).
