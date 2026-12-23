# Research Methods Reference

Load when the compact route is not enough to choose a verifier, design a loop, or adapt proof pressure to a domain.

## Ceiling Breaking and Shape Search

Use when the goal is a new mechanism, a limit looks final or a search has gone flat. The full method is in ceiling-breaking.md. Everything below is for choosing, testing or defending an idea once you have one.

## Fixed-Harness Research Loop

Use for one mutable artifact, one frozen evaluator, and a cheap repeatable run. Require frozen data/evaluator, matched compute and time limits, one primary metric plus guardrails, hidden-cost accounting, reset path, and transfer test. Reject evaluator edits, budget expansion, held-out leakage, dependency changes, or proxy wins that no longer match the claim.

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

## Agent Run Audit

Use when an agent produced or graded the result. Load agentic-research.md for the contract, the warning signs and the review ladder. For the basic act and observe loop see research-operations.md.

## Strong-Inference Tournament

Use when there are more hypotheses than budget.

```text
generate rivals -> merge duplicates -> name where they disagree -> rank by decisions changed per cost -> run -> eliminate -> repeat
```

Require at least two live mechanisms, one conventional rival and one "nothing is happening" rival. Freeze the ranking rule before seeing results. Judges may set test order. They may not award a verdict. Keep eliminated ideas with the observation that killed them. Stop when one survives a test it could have failed, or when no affordable test separates the rest. Reject wins by debate, popularity or novelty.

## Multiverse Analysis

Use when one dataset or benchmark allows several defensible analyses.

```text
fix question and estimand -> list defensible choices -> cut invalid paths before results -> run the rest -> show the whole spread
```

Require the choice list, why each option is defensible, the number planned, run, excluded and failed, and the share of paths on each side of the decision threshold. Test which choice moves the answer most. For AI analysts vary the model and prompt framing, disclose both, and audit each run for validity. Reject majority vote as truth, dropping paths after seeing their result, or calling many paths on one dataset a replication. If the decision flips across defensible paths, the verdict is `OPEN`.

## Forecast Ledger

Use before a costly run or when a team often says "as expected". Record date, claim, expected value with a range, chance of passing the gate, and the result that would surprise you. Lock it before the run. Afterward record the outcome and the miss. Over many forecasts compare stated chances with actual pass rates. Reject edited forecasts and calibration claims from a handful of cases.

## Judge Validation

Use before trusting a rubric, script, human panel or model judge.

Build a small labelled set: valid results in different formats, plain failures, plausible shortcuts, fabricated evidence, and empty or malformed output. Keep it away from candidates. Report false accepts and false rejects separately, since a mean hides which one hurts. Then:

- Reformat a correct answer. The score should hold.
- Swap true evidence for invented evidence. The score should fall.
- Swap answer order and hide author identity. The choice should hold.
- Check cases by hand, including confident ones.

Re-run after any change to judge model, prompt or rubric. Reject a judge that has only seen good answers, or agreement between judges as proof that either is right.

## Defeater Review

Use before a high-cost decision, or when a case looks too clean.

For each claim list what would rebut it, what would break the step from evidence to claim, and what would make the evidence itself unsound. For each doubt record the test, the result and the status: `CLOSED` by evidence, `RESIDUAL` and accepted by a named person, or `OPEN`. Any open doubt that could flip the decision keeps the claim `OPEN`. Reject doubts closed by confidence, seniority or a longer argument.

## Adversarial Collaboration

Use when two camps read the same evidence differently. Both sides agree in writing on the test, the measure, the analysis and what each result would mean, before any data. A neutral party runs it. Publish the disagreement that remains. Agents can play the camps while planning, but one model arguing with itself is not two camps.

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
