# Frontier Discovery

Load for open questions, apparent ceilings or costly undecided mechanisms. Use only the moves that reduce uncertainty; do not turn the README manifesto into eight stages. Keep the original outcome and proof contract.

## Historian: reconstruct the problem

Trace primary work backward and forward to descendants, replications, implementations and negative results. Record dates, experimental settings, enabling technology, abandoned approaches and what changed. Ask why a choice made sense then and whether it is necessary now. Distinguish source fact, stated rationale and inference; unknown history stays unknown.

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

When stuck or discovery upside is high, spend a bounded time/source budget on a distant field. Choose a structural analogy or occasionally take a blind detour: inspect a concrete mechanism or failure before looking for a connection. Before transfer, map source mechanism to target objects/invariant, broken assumptions, preservation test and kill condition (see research-methods.md). Archive failed bridges; do not force metaphors, invent novelty or extend the budget to manufacture a connection.

## Explore, then prove

EXPLORATION: version questions and observations; preserve failures and post-hoc changes. Freeze each probe, not the whole search. Choose the next discriminator by decision-changing information per unit cost; stop/pivot at budget, diminishing information, a binding constraint or decisive result.

CONFIRMATION: promote a precise claim with plausible mechanism, meaningful upside, scoped evidence, strongest baseline, costs and remaining uncertainty. Freeze a fresh or held-out verifier, metrics, budget and rejection gates before acceptance. Do not reuse discovery observations as independent confirmation. A changed verifier starts a new claim/version. Require transfer before production commitment unless the user explicitly accepts open risk.

Use existing Output Contract sections for the ledger: lineage/premise, candidate families (tested/untested, displaced costs), ceiling/scope, raw probe evidence or NOT RUN, decision and next discriminator. No extra template.

## Worked miniature (illustrative, not measured)

If a renderer must transfer S bytes over a link sustaining at most B bytes/s, transfer requires at least S/B seconds; that does not prove the whole renderer is bandwidth-bound. Compare full transfer, sparse updates, persistent state and recomputation. Freeze quality/frame-budget gates, replay sparse and dense traces, measure bytes/time/error, and charge dirty-set detection. Dense updates are the negative control; stale-state counterexamples test invalidation. Borrow dependency tracking from build systems if its invariant survives. Keep the end-to-end claim OPEN until fresh integration/transfer evidence. No run is asserted.
