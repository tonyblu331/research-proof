# Mental Models

Load when the question is fuzzy, the team is attached to an answer, or two people read the same evidence differently. Pick one or two. Each model must change the next action. If it only adds vocabulary, drop it.

The first two groups find new things. The rest judge them. Do not mix them in one sitting. Models that disagree with each other are the most useful pair you can pick. The eight discovery roles, from Historian to Mario, live in frontier-discovery.md.

## Pick by symptom

| What you notice | Model |
| --- | --- |
| "It can't be done" | Doors, not walls |
| Everyone has tried to prove it | Refute first |
| Every single change does nothing | Keys and walls |
| You want a design, not a verdict | Say it backwards |
| Two good rules say opposite things | Let them fight |
| Lots of odd results, no idea which to chase | Learning, not surprise |
| All ideas feel like cousins | Shape under the idea |
| A weird result nobody wants | Stepping stone |
| Lots of tuning, tiny gains | Impossible oracle |
| A win that feels free | Follow the bill |
| Someone else's wall just fell | Fresh key |
| Many tests available, no idea which first | Decision first |
| One explanation, lots of support | Strong inference |
| Everything passes | Severity |
| Plan sounds great, nobody has done it before | Outside view |
| "We expected that" after the result | Forecast, then look |
| The score rises, the product does not improve | Goodhart |
| One clean analysis, many choices behind it | Forking paths |
| The worker also reports the score | Producer is not the judge |
| Nobody can say where a number came from | Chain of custody |
| Several reviewers agree | Shared blind spots |
| A strong case, no listed doubts | Defeaters |
| Old rules nobody remembers adding | Stale scaffolding |

## Find the crack

**Doors, not walls.** A limit is a sentence with assumptions in it. List them and try each handle. Trap: claiming to beat a theorem when you only changed the question. Say which part you changed.

**Refute first.** Before joining the queue to prove a belief, spend a round trying to build its opposite. Trap: a counterexample that breaks one of the original conditions.

**Shape under the idea.** Strip the names and numbers. Ask what it keeps, does, trades and drops. Trap: counting new wording as a new idea.

**Stepping stone.** A result can be bad at the goal and still do something nothing else does. Keep it. Trap: keeping everything. Write the one odd thing it does or let it go.

**Impossible oracle.** Pretend the hardest step is free. If the total barely moves, you were pushing the wrong wall. Trap: reporting the oracle as a result.

**Follow the bill.** A broken ceiling usually moves the cost. Find where it went, then ask if a new shape can shrink that too. Trap: stopping at the first win.

**Fresh key.** When a wall falls anywhere, collect the method and try it on siblings the same week. Trap: carrying the words over without the structure.

**Keys and walls.** A key is a smallest set of rules whose removal breaks the ceiling. A wall is a smallest set that holds it. Every key cuts every wall. Trap: testing one rule at a time and calling the ceiling solid. See proof-tools.md.

**Say it backwards.** Claim the thing is impossible and make a checker defend that. The counterexample is the design. Trap: a model so small that the good move was never allowed.

**Learning, not surprise.** Surprise alone is a bad guide, since noise surprises you forever. Write a guess before each try. Chase the places where your guesses get better. Park the ones that stay random. Trap: dropping a strange result after one look.

## Let them fight

Good methods contradict each other. That is not a flaw to clean up. Each one is right somewhere, and the border between them is where new ideas sit.

Pick a pair. Run both sides honestly. Then ask three questions: where does each one win, what does each one assume, and what would have to be true for both to be right?

| One side | The other side | The question between them |
| --- | --- | --- |
| Remove parts until it breaks | Add a dimension until it is easy | Which part only exists because of the space you chose? |
| Prove it can't be done | Assume it is already done | Where does the proof get stuck? |
| Follow the data | Follow the theory | What does the theory forbid that the data shows? |
| Go deep on one idea | Try twenty shallow ones | What do the twenty share? |
| Exact | Good enough | Who would notice the error, and when? |
| Do less work | Do the work once and share it | What is being computed twice? |
| Copy the best rival | Refuse to look at the rival | What did the blind version do that nobody else does? |
| Expert view | Beginner view | Which rule can the expert not explain? |

Do not settle a fight by voting or by splitting the difference. Settle it with a case where the two must give different answers. If no such case exists, they are one idea in two outfits.

Give each side its own session when you can. One mind defending both tends to make peace too soon.

## Choose the question

**Decision first.** Ask which result would change what you do. Rank tests by chance of flipping the decision, divided by cost. Trap: running the easy test because it is easy.

**Strong inference.** Write at least two mechanisms that could both be true. Find the observation they disagree on. Run that one. Trap: a straw rival. The rival must be one a smart opponent would defend.

**Premortem.** Assume it is six months later and the claim failed. Write the three most likely reasons. Turn each one into a gate or a probe. Trap: listing risks with no test attached.

## Judge the test

**Severity.** Ask how likely this test was to fail if the claim were false. A pass counts only if a wrong claim would probably have failed. Trap: counting many weak passes as one strong pass.

**Outside view.** Start from how often similar claims held up, then adjust for this case. Name the reference class. Trap: choosing the class that flatters the idea.

**Forecast, then look.** Before the run, write the expected value, a range and the result that would surprise you. Compare after. Keep misses in the ledger. Trap: a range so wide it cannot be wrong.

**Goodhart.** Any metric under pressure drifts from the goal. Pair the target with a check the worker is not optimizing. Trap: adding more metrics that share the same loophole.

## Judge how the evidence was made

**Forking paths.** Each cleaning, model and stopping choice is a fork. Ask what a careful rival would have chosen. If defensible forks flip the answer, the spread is the finding. See Multiverse Analysis in research-methods.md.

**Producer is not the judge.** Whoever makes the result does not certify it. This covers people, agents and scripts. See agentic-research.md.

**Chain of custody.** Each reported number needs a path back to a raw file, a command and a version. A break in that path makes the number a claim, not evidence.

**Shared blind spots.** Checks stack only when they fail for different reasons. Two agents with the same model, prompt or context count as one reviewer. Change the method, the data or the tool.

## Judge the confidence

**Defeaters.** List what would undercut the claim, rebut it or break its evidence. Close each one with evidence or carry it as a named residual doubt. Trap: closing a doubt with an argument when a test was cheap.

**Stale scaffolding.** Every rule and helper assumes a weakness. When the model, data or team changes, remove one and measure. Keep what still pays.

## Handle with care

**Competing-hypotheses matrix.** Looking for evidence that rules a hypothesis out is sound. The classic matrix is not proven to remove bias. One study found mixed effects and a possible rise in inconsistent judgments. A later experiment saw less confirmation bias with hypotheses in rows and evidence in columns, and no such gain from the usual layout. If you draw one, use that layout and rate source credibility separately.

**Idea tournaments.** Pairwise ranking helps decide what to test next. A top rank is a priority, never a result.

## What this rests on

The matrix note rests on experiments listed in source-patterns.md. The rest are reasoning tools from mathematics, invention, philosophy of science, forecasting, forensics and safety engineering. They have not been measured inside this skill. Treat them as prompts for better tests, not as evidence.
