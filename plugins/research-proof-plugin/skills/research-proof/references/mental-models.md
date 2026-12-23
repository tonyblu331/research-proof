# Mental Models

Load when the question is fuzzy, the team is attached to an answer, or two people read the same evidence differently. Pick one or two. Each model must change the next action. If it only adds vocabulary, drop it.

The eight discovery moves (Historian, Philosopher, Mathematician, Child, Magician, Plumber, Vandal, Mario) live in frontier-discovery.md. Use those to find ideas. Use these to judge them.

## Pick by symptom

| What you notice | Model |
| --- | --- |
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

The matrix note rests on experiments listed in source-patterns.md. The rest are reasoning tools from philosophy of science, forecasting, forensics and safety engineering. They have not been measured inside this skill. Treat them as prompts for better tests, not as evidence.
