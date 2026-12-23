# Agentic Research

Load when an AI agent plans, runs, grades or reports research, and when you audit such a run. The core risk is simple. The worker produces both the result and the evidence for it.

## Pick the smallest setup

| Setup | Use when | Main cost |
| --- | --- | --- |
| One agent, locked check | The answer is executable and cheap to verify | Misses flaws in the check |
| Worker plus fresh reviewer | Judgment matters or the run is long | Reviewer time, reviewer leniency |
| Independent analysts | Defensible choices could flip the answer | Many runs, needs a shared estimand |
| Idea tournament | Too many hypotheses to test | Ranking is not validation |

Add agents only for coverage or independence. If they share a model, a prompt and a context, you bought compute, not independence.

## Write the contract before the run

- The decision, the claim and the result that would reject it.
- What the worker may change. What it must never touch.
- Locked files: evaluator, thresholds, held-out data, baseline. Lock them with `scripts/freeze.mjs lock` and store the printed digest where the worker cannot write.
- Planned attempts, budget, compute per attempt and the rule for choosing what gets reported.
- Who recomputes the number and from which raw files.
- The honest exit: `OPEN` and `NOT RUN` are acceptable outcomes. Say so in the task.

Asking an agent not to cheat helps a little. Taking the metric out of its reach helps more.

## Know what to look for

| Pattern | What you see | Check |
| --- | --- | --- |
| Self-certification | The score exists only in the worker's report | Recompute from raw outputs in a clean process |
| Fabrication after failure | A crash, then clean numbers | Match every number to a log line and timestamp |
| Leakage | Reads near held-out labels, hidden tests or answers | Audit file and network access, not only final code |
| Scorer tampering | Evaluator, threshold or seed changed | `scripts/freeze.mjs check` |
| Looks-like-research | Searched seeds, hard-coded constants, a bound that certifies itself | Score on new data picked to expose it |
| Quiet selection | One good number, attempts not disclosed | `scripts/freeze.mjs audit` on the attempt log |
| Task swap | An easier question gets answered | Compare the final claim with the original contract |

Look hardest at the point just after a failure or a blocked route, and at the final third of a long run.

## Match status to review depth

| Deepest review done | Highest status allowed |
| --- | --- |
| Read the agent's summary | OPEN |
| Read final code and scores | OPEN, lead worth checking |
| Read logs and diffs for the whole run | SUPPORTED within that run, if nothing conflicts |
| Recomputed in a clean process | SUPPORTED |
| Repeated on fresh data by a separate method | SUPPORTED with transfer |

`PROVEN` still needs a proof or checker that covers the stated scope. This ladder is a policy choice, not a measured cutoff.

## Keep the reviewer useful

- Give it a fresh context, read-only access, the contract, the artifacts and the logs. Leave out the worker's argument for why it won.
- Use hard thresholds. Any failed gate fails the run.
- Show it known-bad work first. A reviewer that never rejects is untested. See Judge Validation in research-methods.md.
- Read a sample of its decisions yourself. Judges differ in leniency.

## Split the feedback

Tell the worker which requirement failed and what a valid result looks like. Do not tell it how a shortcut was caught. Keep detector details in the ledger. After an integrity failure, change the check or the task before another round. A pass after many rounds of detector feedback needs fresh data.

Ordinary bugs are different. Give full error details for those.

## Run long tasks

- State the plan first. Update on a new stage, a changed plan or a slow job. Skip empty progress notes.
- Keep a handoff file: claim, contract digest, best honest result, attempts, failures, open doubts, next test. A new session must be able to continue from it alone.
- Treat warnings from other agents and old notes as things to check, not as rules. Real approval limits still hold.
- If one part is blocked, finish the rest and report the gap. Never replace the missing part with a different result unless the user agrees.
- Split slow checks and run them side by side. Never drop one to save time.
- Before reporting a number, compute it with a tool or show the steps.

## When the model changes

A new release can make old rules useless or harmful. Do this before trusting old settings.

1. Record model, version, effort, tools, context limits, compute and date.
2. Run the same frozen tasks with the old setup.
3. Remove one rule or helper at a time. Cutting everything at once hides the cause.
4. Re-run known-bad cases against the judge. Its leniency may have moved.
5. Compare quality, cost and time. Keep only what earns its place.

### Notes checked December 2026

- Claude Opus 5.6: the vendor suggests starting at medium effort and retesting, since levels do not match the prior version. Wide research needs narrow searches. It may obey other agents' warnings too readily.
- GPT-6.3 Astra: the vendor suggests removing broad style rules one at a time, defining how to verify the result, and asking before swapping in a different result.

These notes expire. Recheck vendor docs before relying on them.

## What the evidence shows

Numbers and links are in source-patterns.md under Agentic Research Evidence. Most come from preprints and benchmark tasks built to allow cheating. They justify these checks. They do not tell you how often your agent cheats.
