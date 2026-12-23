# Proof Tools

Load when a ceiling can be written as states and moves, when someone says "impossible", or when testing alone cannot settle a claim.

Proof is usually the last step. Here it is also a search tool. A checker that must prove "this can't be done" has only two ways out. It proves it, or it hands you the way to do it.

## Say it backwards

1. Write the thing you want as something that must **never** happen. "No plan reaches the goal in 5 steps."
2. Give the checker every legal move and let it try all of them.
3. If it breaks the rule, the shortest break is your design. If it cannot, you have a real wall for that model.

TLA+ users solve puzzles this way. The error is the answer.

## Find keys and walls

A ceiling stands on rules. Some are laws. Most are habits.

- A **key** is a smallest set of rules whose removal breaks the ceiling.
- A **wall** is a smallest set of rules that is enough to hold it.

Every key must cut every wall. So if two walls stand, dropping one rule can look useless while a pair opens the door. Trying one assumption at a time will tell you the ceiling is real when it is not.

The steps:

1. List every rule. Include the ones so obvious that nobody wrote them down.
2. Check the ceiling with all rules on. If it falls already, it was never a ceiling.
3. Drop one rule, then every pair, then triples. Skip sets that contain a known key.
4. Read each break. It is a new shape. Build it for real.
5. If nothing breaks with every rule gone, you missed a rule or you found a law. Look for the missing rule first.

`proof/doors` in this skill runs all five and prints keys, walls and the way through. Its example has no single key and two different pairs.

This is an old, proven link between conflicts and repairs. See Keys and walls in source-patterns.md.

No tool at hand? Do it on paper. Make a grid of rules against rules and ask of each pair: "what could I do if both of these were gone?"

## Three strengths of yes

| You have | Say | Never say |
| --- | --- | --- |
| Random tests passed | SUPPORTED, with the count | proven |
| Every state of a finite model checked | PROVEN for this model and size | proven in general |
| A checked proof over all sizes | PROVEN under these assumptions | true in the world |

A search that hit its limit is OPEN. Treat "stopped early" as no answer.

## Which tool

| Need | Use | Notes |
| --- | --- | --- |
| Try every state, get a counterexample | Blood with its `verify` library | First choice here. One language for the model, the checker and the fast code. Early pre-alpha. |
| Prove it for all sizes | AnTT, or Lean 4 when you need its large math library | AnTT is a research preview. Lean is the steadier choice. |
| Prove the real program does what the model says | Rattle | Contracts proved with the build. Its compiler takes hours and about 32 GiB to build. |
| Timing, order, many workers | TLA+ or Blood's liveness checks | Good for protocols and caches. |
| Hot measurement code | Blood, Rust or C | |

Keep Python out of the judge. Slow loops shrink the search, and loose types hide mistakes in it. The two small helpers in `scripts` use Node because it is already on most machines.

If a tool is missing, ask before a long install. Otherwise write the model anyway and mark it NOT RUN.

## Make the proof fight back

- **Break it on purpose.** Change one number so the claim is false. The checker must refuse. If it accepts, your model says nothing.
- **Ask which rules the proof used.** A rule the proof never touches is not holding that wall. That is free news about where to look.
- **Check twice, differently.** Write a small brute force in another language and compare the answers.
- **Match the model to the machine.** Run the found design on the real judge. If the two disagree, the gap is a bug or a discovery.
- **Write down what the model left out.** Memory, math per step, bandwidth, setup, energy, people.

## Limits

- The checker only sees the moves you gave it. A new kind of move is still your job. That is what Play is for.
- Small models can hide things that appear at scale.
- A wrong statement can have a perfect proof. Read the statement out loud and ask a stranger what it claims.
