# Research Methods Reference

Load when the compact route is not enough to choose a verifier, design a loop, or adapt proof pressure to a domain.

## Fixed-Harness Research Loop

Use for one mutable artifact, one frozen evaluator, and a cheap repeatable run. Require frozen data/evaluator, one primary metric plus guardrails, hidden-cost accounting, reset path, and transfer test. Reject evaluator edits, budget expansion, held-out leakage, dependency changes, or proxy wins that no longer match the claim.

## Proof Ladder

Use for mathematical, algorithmic, architecture, or scientific claims. Mark the exact level reached:

```text
example -> counterexample search -> invariant -> lemma -> proof sketch -> executable checker -> formal proof
```

Do not mark `PROVEN` unless the verifier is appropriate for the domain and scope.

## Cross-Domain Transfer Search

Use when a distant field may unlock a problem. For broad searches, compare multiple source fields; for a cheap detour, one is enough. A blind detour may precede analogy (see frontier-discovery.md). Before transfer, map source and target objects/operations/invariants, broken assumptions, preservation checks, kill condition, and smallest construction or counterexample. Use a bridge table only when useful. Reject metaphor as proof or importing assumptions that fail in the target.

## Divergent Researcher Pool

Use when priors are weak and exploration is cheap. Give lanes different priors/tool biases, keep scoring frozen, merge findings in a ledger, and compare finalists on held-out cases. Diversity helps search but raises anti-hacking burden.

## Evaluator-Gated Program Search

Use when candidates are executable programs or structured artifacts.

```text
seed candidates -> generate variants -> run evaluator -> store frontier -> sample next frontier
```

Prefer interpretable wins. Reject clever artifacts that exploit the evaluator instead of solving the claim.

## Observable Agent Loop

Use for multi-step tool work where each observation changes the next action.

```text
goal -> state -> action -> observation -> verification -> state update -> stop/continue
```

Require stopping condition, compact state, tool contracts, grounded observations, verification after each action, and budget limits. Reject repeated failed actions, hidden tool failures, or action without new evidence.

## Evidence Synthesis

Use when papers, official docs, or prior work determine the baseline. Require source date/link, search strategy, source families/databases, inclusion/exclusion criteria, deduplication rule, screening decisions, synthesis method, and source that could weaken the favorite idea. For citation-backed claims, verify metadata and support. For quantitative claims, inspect design, assumptions, missing data, effect sizes, confidence intervals, practical significance, and freshness.

## Mechanistic Audit

Use when behavior looks correct but the mechanism is untrusted. Separate behavior evidence, internal/mechanistic evidence, and intervention evidence. Name a mechanism hypothesis, probes that distinguish it from shortcut use, and a failure gallery. Reject fluent explanations as proof of the actual mechanism.

## Artifact / Perceptual Systems Review

Use for graphics, simulation, interaction, generated media, robotics visuals, or technical artifacts. Require artifact boundary, quantitative metrics, perceptual evidence, ablations, stress cases, reproducible outputs, and strong baselines. Reject cherry-picked demos, ignored artifacts/latency, missing ablations, or irreproducibility.

## Tool-Grounded Scientific Workflow

Use when models connect to scientific tools, databases, literature, code, lab protocols, or experiment planning. Require tool/source inventory, trust/freshness/permissions/failure modes, separation of model reasoning from retrieval, expert review boundary, governance for high-stakes/dual-use domains, and external validation before readiness claims.

## Clinical-AI Reporting Review

Use for clinical prediction, medical AI, diagnostic models, or randomized trials. Require intended use, population, setting, inputs, outputs, comparator, clinical action, harm boundary, data provenance, missingness, model specification, calibration, external validation, code/protocol access, trial registration when applicable, participant flow, harms, disclosures, and separation of discrimination, calibration, clinical utility, burden, and recommendation strength. Reject one-dataset or one-metric readiness.

## Protocol-Frozen Evidence Review

Use for clinical, scientific, policy, or intervention questions where causality/certainty matter.

```text
question -> protocol freeze -> evidence collection -> bias/confounder review -> certainty rating -> recommendation boundary
```

Require population, intervention/exposure, comparator, outcome, time window, measurement method, frozen eligibility/outcomes/analysis/stopping/adverse-effect handling, controls or causal strategy, certainty downgrades, and replication or transfer. Reject narrative plausibility, post-hoc outcomes, ignored harms, or skipped confounders.

## Causal Identification Review

Use when X is claimed to cause Y. Require population, treatment/exposure, comparator, outcome, time window, estimand, decision threshold, identification strategy before estimation, confounder map, unmeasured-confounder record, sensitivity analysis, placebo or negative-control pressure, replication/transfer, and reviewer or review authority able to accept causal assumptions. Reject prediction-as-causation or action without assumptions.

## Causal Attribution Review

Use for hard debugging, regressions, benchmark anomalies, leakage concerns, numerical residuals, or multi-agent synthesis misses with many plausible contributors.

```text
bounded lateral aperture -> evidence contract -> Pre-D1 Candidate Map -> Ranking Basis -> canonical evidence rows -> attribution cube -> observed-evidence causal ranking -> minimal discriminator -> residual guard -> synthesis
```

Require:

- Bounded lateral aperture: each weird branch states mechanism, expected signature, kill condition, and needed row dimensions.
- Canonical evidence rows before broad prose: row grain, dimensions, measures, missing fields.
- Attribution cube that ranks observed pressure, not plausibility alone.
- **Pre-D1 Candidate Map** with **Ranking Basis**: `information_gain_priority`, `symptom_fit_prior`, `operational_check_order`, or `observed_evidence_ranking`.
- Only `observed_evidence_ranking` may be causal, and only when **EvidenceRefs** are resolved to provided artifacts: row ids, cube cells, D1 output, negative controls, or ablations. Unresolved EvidenceRefs downgrade the basis.
- `DOMINANT_UNKNOWN_PENDING_D1` until the first decisive discriminator can name a dominant contributor.
- Residual guard for secondary contributors and a promotion gate requiring dominant win, residual guard, negative controls, and no evidence-contract violation.

Reject dominant-cause claims from prior-only tables, subagent vote averages, unresolved EvidenceRefs, fake `observed_evidence_ranking`, erased residual risks, or lateral ideas with no test path.

### Implementation proof-report contract

Use when a report claims a feature, workflow, benchmark fix, or harness status is implemented/closed.

- Derive headline status from raw evidence fields; unavailable, missing, zero-sample, not-run, or `OPEN` data downgrades the headline.
- Name rows by active behavior, not roadmap intent; use scaffold/schema labels until active evidence exists.
- Feature gates check existence, mode, resources, positive observations, and behavioral difference from fallback.
- A proxy metric cannot close a target-outcome claim unless target-path evidence measures the same boundary.
- Evidence readers are proof code: test absent, disabled, enabled, malformed returns; never recurse into a wrapper.
- Optimization claims describe the local loop, pass, data movement, and observation shape.
- External references state `proves` and `does not prove`; inspiration is not local evidence.
- Reports state whether build, tests, integration runs, target-path observations, and snapshots actually ran.

## Design-Science Review

Use for artifacts, interfaces, methods, workflows, or engineered interventions. Require stakeholder need, context, artifact hypothesis, success metric, guardrails, win condition, baseline workflow, strongest competing artifact, prototype boundary, user evidence separated from interpretation, and iteration log tied to evidence. Reject favored-solution starts, internal preference as user evidence, usability theater, or missing context of use.

## Readiness / Transfer Ladder

Use when a prototype, paper result, demo, or lab fixture is treated as innovation evidence.

```text
principle -> lab proof -> relevant environment -> integrated system -> operational context -> maintainable deployment
```

Require interface assumptions, dependency readiness, integration risk, operational burden, safety margins, monitoring, rollback, and maintenance evidence. Reject demo-as-deployment proof.

## Progressive-Program Review

Use for agendas, roadmaps, theses, or field directions. Separate hard core, protective belt, progressive signal, and degenerating signal. Reject programs that absorb every failure by moving goalposts or cannot name pivot evidence.

## Transfer Gate

Use when a research win must survive outside the sandbox. Ask what changes in scale, latency, memory, cost, API contract, UX, operations, monitoring, distribution, adversaries, human review, and rollback. Sandbox wins are `SUPPORTED`, not `PROVEN`, until transfer passes.
