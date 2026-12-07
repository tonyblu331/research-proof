# Frontier Discovery

Load when asking what could exist, when mechanisms are undecided, when a field appears to have hit a ceiling, or when a costly architecture commitment needs de-risking. Do not add this ceremony to routine claim checks. Research Proof remains standalone.

## Research philosophy

> We shouldn't only benchmark what we have built. We should experimentally investigate what could exist.
>
> Read like a historian.
>
> Question like a philosopher.
>
> Imagine like a child.
>
> Formulate like a mathematician.
>
> Experiment like a plumber.
>
> Break things like a vandal with a lab notebook.
>
> Eliminate work like a magician.
>
> Occasionally, jump down a completely unrelated pipe like Mario and see where it leads.

Learn which possibilities are real, which constraints bind, and which questions are worth pursuing before paying the cost of a production architecture. Novelty is neither an objective function nor proof.

## Historian: reconstruct the problem, not the citation list

Trace primary work backward through its references and forward through descendants, replications, implementation notes and negative results, when available. Record source dates, actual experimental settings, enabling hardware/data/tooling, failed or abandoned alternatives, and what authors optimized for. Ask why this direction made sense at that time, what changed since, and which choices were contingent rather than necessary. Distinguish stated rationale, measured evidence and inferred rationale. Missing history remains unknown; never invent motives or claim a complete search.

## Philosopher: interrogate the premise

State the outcome independently of the proposed architecture. Ask whether the operation is necessary, whether the metric is a proxy, which assumption makes the problem difficult, and what happens if it is removed, inverted or made explicit. Consider eliminating work, amortizing it, moving it across time or representation, changing who does it, exploiting structure or accepting a bounded approximation. Include the strongest conventional alternative and the do-nothing baseline. Keep objective changes explicit: solving an easier problem is not a win at the original one.

## Child: imagine before defending

Ask naive questions a specialist might stop asking. Imagine the desired outcome if a supposedly fixed assumption, interface, representation, or resource constraint vanished; invert it, exaggerate it, or ask what an impossible oracle would do. Generate at least one materially different hypothesis when the search is stuck. A counterfactual is an instrument for finding a binding constraint, not permission to ignore it. Restore the constraints, state the preserved outcome, and turn the promising branch into a testable proposition or discard it.

## Mathematician: map the possibility space

Define objects, operations, invariants, error budgets, workload and resource model. Construct structurally different candidate families, not parameter variants of one favored family. Identify what would distinguish them. Derive analytic lower bounds on cost or upper bounds on achievable quality where justified; state assumptions, units and quantifiers. Use idealized oracles, relaxed constraints, adversarial inputs, sensitivity sweeps and limiting cases to separate:

- Mathematical impossibility or conditional bound (requires a valid derivation).
- Resource/model limit (conditional on bandwidth, compute, storage, latency, information or another named constraint).
- Empirical frontier (best observed result within specified inputs, equipment and budgets; not a global ceiling).
- Implementation bottleneck (may disappear with a different representation or schedule).
- Conjecture or unknown.

For each claimed ceiling, identify the constraint whose removal might move it, the cost of removal, and a counterexample or experiment that could weaken the conclusion. Never call a failed experiment proof of impossibility.

## Plumber: build the smallest instrument

Before production architecture, design cheap, isolated experiments that answer a question rather than imitate a complete system. Prefer a toy solver, synthetic workload, oracle, trace replay, simulation, calculation, ablation, microbenchmark or counterexample generator. Instrument the suspected bottleneck directly. Include a conventional baseline, null/negative control where appropriate, known-good/positive control where feasible, and failure cases.

For each experiment record:
- Question, competing mechanisms and distinct predicted signatures.
- Inputs, assumptions, environment, seed, frozen measurements and rejection/interpretation rules.
- Mutable probe, budget, repetitions/uncertainty when relevant, raw results with units and artifact locations.
- What changed, what did not, confounders, scope and the decision the result could change.

Run the cheapest discriminating probe when tools, permissions, safety and budget allow; record actual commands and raw output. Otherwise specify an executable plan and mark it NOT RUN. A toy probe tests its own boundary, not end-to-end performance. An idealized oracle is not a deployable competitor. Estimate best-case headroom separately from attainable implementation performance; charge overhead, failure recovery, accuracy, integration and resource tradeoffs.

## Vandal with a lab notebook: break the hypothesis, not the world

Try to make the candidate fail on purpose. Remove one dependency, saturate one resource, corrupt a synthetic input, invert a distribution, force the pathological case, or construct a counterexample that attacks the strongest assumption. Predict which behavior should break under each competing mechanism, then inspect the actual failure signature. Include a negative control and a known-good reference where feasible. Record the perturbation, seed, expected failure, raw observed failure or survival, and what assumption it challenges.

Use only authorized, isolated, reversible experiments with synthetic or disposable state. Never damage production, mutate the frozen verifier, corrupt real user data, or treat unsafe actions as research. If the test is infeasible, mark NOT RUN. A surviving probe is scoped evidence; an unexpected failure is a research lead, not automatic proof of its cause.

## Magician: make the work disappear

Before optimizing a costly operation, construct a candidate that removes, amortizes, defers, shares, or substitutes it. Ask which outputs must be observable, which invariants must hold, and whether the consumer actually needs the operation at all. Compare a no-work or ideal oracle (headroom only), the strongest real baseline, and a realizable elimination candidate. Preserve the original quality, correctness, latency and resource guardrails or explicitly negotiate a new claim. Account for every cost moved into preprocessing, storage, metadata, invalidation, synchronization, error, recovery, or human work. Probe the crossover where the eliminated work returns or the alternative loses. Reject a speedup that merely moves the bill beyond the measurement boundary.

## Mario: bounded lateral aperture

When the search is trapped in a shared assumption or the expected value of discovery is high, spend a small, explicit part of the exploration budget on a genuinely unrelated mechanism. A detour can come from biology, logistics, information theory, manufacturing, games, materials or elsewhere. Choose by structural analogy, not fashion, or occasionally choose a distant field before any analogy is known (a blind detour). For a blind detour, set a small time/source budget, inspect a concrete mechanism or failure, and only then look for a bridge. Before transferring or testing a mechanism, state the source mechanism, target invariant, mapping, broken assumptions, smallest test and kill condition. If the bridge is absent or fails, archive the branch; do not force the metaphor or extend the budget simply to find a connection. Cross-domain inspiration never proves target-domain novelty or success. A detour is optional for narrowly specified or low-value questions.

## Explore, then prove

EXPLORATION: keep a versioned question and observation ledger. Freeze each probe's comparison boundary and interpretation rules before its run; candidate generation and future probe design may change in response to observations. Label post-hoc discoveries exploratory, preserve failed runs and record material changes. Do not silently reuse exploratory observations for acceptance.

CONFIRMATION: promote only a precise claim with meaningful expected upside, a plausible mechanism, scoped evidence, strongest baseline, costs, remaining uncertainty and a new or held-out discriminator. Freeze the confirmation verifier, metrics, budget and rejection gates before running it. A changed verifier starts a new claim/version; do not move goalposts. Follow the main proof ladder and transfer gate. No production implementation commitment until the relevant decision gate is met unless the user explicitly accepts an open risk.

Stop or pivot at the agreed budget, diminishing information gain, a binding constraint, failure of the bridge or a decisive result. Do not invent results. Choose the next test by expected decision-changing information per unit cost, not by how likely it is to favor the candidate. Keep alternative families and killed branches in a compact ledger rather than burying them in the architecture.

## Compact discovery ledger

Use the main Output Contract; embed these fields in its existing sections rather than introducing a mandatory report template.

| Field | Minimum evidence |
| --- | --- |
| Lineage / premise | Source, date, original constraint, fact vs inference, what changed |
| Candidate family | Mechanism, baseline, preserved target, assumption or tradeoff; eliminated work and displaced costs if applicable |
| Ceiling | Type, units, scope, derivation or observed artifact, challenge |
| Probe | Prediction, comparator/control, budget, frozen boundary, actual result or NOT RUN; adversarial perturbation and failure signature if applicable |
| Decision | CONTINUE / REFINE / PIVOT / REJECT; why, remaining uncertainty, next pressure |

## Worked miniature (illustrative, not measured)

Question: Can an interactive renderer process a full working set within a frame budget? If an algorithm must transfer at least S bytes per frame through a link with a sustained rate no greater than B bytes/s, that transfer requires at least S/B seconds. This conditional lower bound does not prove the whole renderer is bandwidth-bound; it does not apply to an alternative that legitimately changes the required bytes.

Compare full transfer, sparse updates, persistent state and recomputation as candidate families. Use a trace replay with known sparse and dense workloads; measure bytes, elapsed time and error. Freeze the frame budget and quality guardrails; use dense updates as a negative control for the sparse-update advantage. A perfect dirty-set oracle estimates headroom but its detection cost must be charged in a real candidate. Incremental build dependency tracking can suggest invalidation rules; test them against stale-state counterexamples. If only the sparse toy wins, label the target claim OPEN pending integration and transfer. No run or hardware result is asserted here.
