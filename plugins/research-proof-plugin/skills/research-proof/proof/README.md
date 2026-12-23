# Proof kit

Two small, runnable examples. One finds doors in a ceiling. One proves the floor under it.

| Folder | Language | What it settles |
| --- | --- | --- |
| `doors` | [Blood](https://github.com/anomalyco/blood) | Every case of a small model. Prints keys, walls and the way through. |
| `floor` | [AnTT](https://github.com/anthropics/rattle), the proof assistant behind Rattle | Every size at once. |

## Doors

```sh
cd doors
blood test
blood build doors.main -o /tmp/doors && /tmp/doors
```

Tested with Blood 0.0.19 on Linux.

```text
CEILING  x^15 needs 6 multiplies
KEY      drop use only x or the last value + keep one value besides x
         powers held in turn: 1 -> 2 -> 3 -> 5 -> 10 -> 15
KEY      drop values only grow + no dividing
         powers held in turn: 1 -> 2 -> 4 -> 8 -> 16 -> 15
WALL     use only x or the last value + values only grow
WALL     keep one value besides x + values only grow
WALL     use only x or the last value + no dividing
WALL     keep one value besides x + no dividing
CHECKED  11 rule sets, complete
```

Dropping any one rule changes nothing. Two different pairs open it. A separate C search gave the same two keys. Among powers 2 to 40, six hide this way: 15, 23, 27, 30, 31 and 39.

The model stops at power 63, so it says nothing about routes that go higher. This is a teaching case. Short ways to reach x^15 have been known for a long time.

**Your own ceiling.** Copy `power.blood`. Change four things:

1. `rules`: every assumption, one line each. Add the ones that feel too obvious to write.
2. `State` and `Move`: the least that keeps the problem honest.
3. `legal`: one place where each rule is checked with `gone(m, i)`.
4. `check`: the claim said backwards, "the goal is never reached".

Start tiny. Sixteen rules is the limit and each one can double the work.

## Floor

```sh
cd floor    # set ANTT in antt-project.json to your AnTT folder first
antt check --no-cache src
```

It proves that after k steps no held power passes 2^k, with every rule above dropped, for every k. So x^15 can never take 3 steps. The model checker showed that 4 is not enough either and 5 is.

Tested with a local build of AnTT from the 17 December 2026 release.

## What these tools do not do

- Blood is early pre-alpha. AnTT and Rattle are a research preview with known gaps. Do not rest anything safety critical on them.
- A proof covers the model. If the model leaves out the thing that hurts, the proof is true and useless.
- Neither one measures speed or memory. Time the real thing.
