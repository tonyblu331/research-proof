# Frontier Discovery

For open questions and costly undecided mechanisms. When the limit itself is the target or ideas keep looking alike, start with ceiling-breaking.md. Explain one question plainly: strongest verified result (or unknown), precise gap, and result that would move it. Choose useful moves, not eight stages; preserve the outcome and proof contract.

## Historian: reconstruct the problem

Read the closest primary work until its limit is clear. Trace references, replications, implementations and negative results as needed. Record dates, settings, enabling technology, abandoned choices and what changed. Distinguish facts, stated rationale and inference; never invent missing history or assert universal novelty from incomplete search.

## Philosopher: question the premise / Child: imagine / Magician: eliminate work

Define the desired outcome without the favored mechanism. Ask what would happen if a fixed constraint vanished, inverted or became explicit; use an impossible oracle to expose headroom, then restore real constraints. Compare structurally different families, including the strongest conventional and do-nothing baselines. Before accelerating an operation, try eliminating, sharing, deferring, amortizing or substituting it.

Preserve observable outputs and quality/error budgets; explicitly version any changed objective. Charge costs moved into preprocessing, metadata, memory, invalidation, synchronization, recovery or human work. Find the crossover where removing work stops paying off. An oracle is not a deployable competitor; novelty or a cheaper proxy is not a win.

## Mathematician: locate the ceiling

Define objects, operations, invariants, assumptions, workload, error budgets, units and resource model. Derive bounds where justified; use limiting cases, relaxed constraints and sensitivity sweeps. Classify each limit:

- Mathematical impossibility or conditional bound: valid derivation with scope and quantifiers.
- Resource/model limit: conditional on a named compute, bandwidth, storage, information or other constraint.
- Empirical frontier: best observed under stated inputs, hardware and budgets, not a universal limit.
- Implementation bottleneck: contingent on representation or schedule.
- Conjecture or unknown.

Name what constraint binds, the cost of removing it, and what evidence could weaken the limit. Failure of one implementation is not proof of impossibility.

## Plumber: build / Vandal with a lab notebook: break

Use the cheapest discriminator, not a production prototype: toy solver, trace replay, synthetic workload, calculation, oracle, ablation or microbenchmark. Predict different signatures under competing mechanisms. Include baseline, negative and known-good controls where feasible. Attack the strongest assumption: remove a dependency, saturate a resource, invert a distribution or generate a counterexample. Use authorized, isolated, reversible probes with disposable state; never change the frozen verifier, production or real user data.

Freeze inputs, measurement, interpretation/rejection rules and budget for each probe. Record prediction, perturbation, environment/seed, commands, raw results with units/artifact locations, repetitions/uncertainty where relevant, confounders and decision changed. Execute when feasible; otherwise provide an executable plan and mark NOT RUN. A toy result is scoped evidence; an unexpected failure is a lead, not proof of its cause.

## Mario: take an unrelated pipe

Park tangents. When stuck or upside is high, budget a distant-field detour: structural analogy or occasional blind detour before a connection is known. Before transfer, map mechanism to target objects/invariant, broken assumptions, preservation test and kill condition (see research-methods.md). Return with a discriminator or archive the branch; never force a metaphor.

## Explore, then prove

EXPLORATION: compare alternatives cheaply, then deepen the same question. Widen only if evidence, a binding obstacle or a bounded detour warrants it. Version questions, observations, failures and post-hoc changes; freeze each probe. Let evidence choose the next discriminator by decision-changing information per cost. Stop/pivot at budget, diminishing returns or decisive evidence.

CONFIRMATION: promote a precise claim with plausible mechanism, meaningful upside, scoped evidence, strongest baseline, costs and remaining uncertainty. Freeze a fresh or held-out verifier, metrics, budget and rejection gates before acceptance. Do not reuse discovery observations as independent confirmation. A changed verifier starts a new claim/version. Require transfer before production commitment unless the user explicitly accepts open risk.

Use existing headings: premise, tested/untested families and displaced costs, ceiling/scope, raw evidence or NOT RUN, decision and next discriminator. Report the advance or blocker, not a tour of adjacent work.

## Test the same problem twice

Before inspecting scores, specify a transformation, the relation the outputs must satisfy, and an independent cost limit. Change one factor per pair. Map transformed outputs back before comparison.

- Reorder independent inputs or rename identifiers. Check equivalent outcomes. Preserve causal order and tie rules.
- For multiple optima compare feasibility and objective value. For numerical or stochastic outputs freeze a tolerance or distributional test and its uncertainty budget first.
- Check a small instance against an independent oracle. Two equally wrong answers can agree. Include a deliberately broken result to confirm the judge can fail.
- Predict how work grows. Construct a hostile shape at fixed size, then scale it. Alternate run order, reset state and record both time and a cause-specific counter such as queue visits. Separate incorrect answers, valid timeouts and invalid measurements.

If the suite saturates, keep its scores. Label harder probes exploratory. Minimize a failing pair, contrast two mechanisms with different scaling predictions and check the proposed fix on fresh inputs. Treat each underlying problem as one unit however many variants you generated. Stop when the decision is settled or the budget expires.

## Characterize and move a limit

Use this loop when an average hides a failure, a benchmark saturates or the user wants to push further. Spend the next trial where rival predictions disagree.

1. **Anchor.** Pick a realistic task and an observable success criterion. Freeze the resource envelope, minimum acceptable reliability, trial count, stopping rule and independent holdout. Include a simple control. For a model, record model snapshot, scaffold, tools, sampling, context and inference budget. Attribute results to that configuration.
2. **Find the edge.** Choose a meaningful axis (dependency depth, ambiguity, distractor density, memory pressure, contention). Start typical. Double difficulty within budget until a reproducible miss, then narrow the interval if success is monotone. Check beyond the miss. If performance recovers, map separate failure regions. If all pass, report a lower bound on tested reach. If all fail, simplify and verify the harness.
3. **Explain.** Minimize a failing example while preserving failure. Compare with a neighboring pass. Replay with one factor removed or an oracle substituted. Test a suspected interaction in four cells (neither, each alone, both). Inspect traces and final state for tool, judge, environment or task defects. Treat unstable boundaries as uncertain. Keep timeouts and invalid runs visible.
4. **Move.** Predict a measurable shift before intervening. Try a change in representation, search, decomposition or elimination of work. When cheap, explore structurally distinct candidates against an executable judge. Retain diverse useful failures. Compare at equal total cost, then separately vary budget. If repeated attempts find solutions but selection fails, improve verification. If none succeed, change the approach. Stop on decisive evidence, exhausted budget or no new discriminating prediction.
5. **Confirm.** Replay the original failure and easy controls. Compare frozen systems on paired fresh tasks around the old edge and in a different distribution. Report counts by level, uncertainty across independent tasks, regressions, costs and remaining failure. Separate one-shot success, any-of-k discovery and all-k reliability. Charge all attempts. Never infer single-run reliability from the best sample.

Example (hypothetical). An agent loses a requirement after 12 edits. Hold token count fixed and vary dependencies. Then hold dependencies fixed and add irrelevant context. If only dependency depth hurts, try an explicit dependency graph. Reject if a simple checklist matches it at lower cost or easy tasks regress. Confirm on unseen projects with different file layouts.
