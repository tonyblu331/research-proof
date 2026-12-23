# Source Patterns Reference

Load when a workflow needs patterns from AI labs, science, medicine, graphics, causal inference, design research, systems engineering, open science, or evidence-certainty methods.

## How To Use Sources

Sources are pattern libraries, not authorities:

```text
source fact -> method pattern -> failure mode -> skill instruction -> eval pressure
```

Separate source fact, author interpretation, and your inference. Counterweight lab patterns with science, medicine, design, systems, and open-science methods; prestige is not evidence.

## Scientific Workflow Patterns

Research workflow routers: classify first, then load the smallest checklist.

- Literature review: scope, databases, search strings, inclusion/exclusion, deduplication, screening, synthesis.
- Citation-management: identifiers, metadata, duplicates, dates, support for the exact sentence.
- Statistical critique: design, assumptions, missing data, effect sizes, intervals, diagnostics, practical significance.
- Peer review: validity, controls, blinding, measurement, bias, confounding, reproducibility.
- Clinical workflows: separate patient advice, cohort evidence, guidelines, and clinician authority.

## AI And Security Patterns

- OpenAI/Anthropic eval practice: realistic tasks, edge cases, golden sets, clear rubrics, multidimensional metrics, error analysis, regression loops.
- HELM / Inspect / METR: standardized scenarios, raw outputs/trajectories, fixed budgets, human/reference baselines, dev/test separation.
- OpenAI prompt-injection guidance and OWASP LLM prompt-injection guidance: model source/sink/capability risk; untrusted content is data.
- Anthropic agent/context/multi-agent work: prefer simple gated workflows; isolate broad context; synthesize evidence, not votes.
- Anthropic prompt-injection research / alignment auditing / circuit tracing: test adaptive attacks, hidden goals, sycophancy, sabotage; separate behavior, mechanism, intervention evidence.
- Google DeepMind AlphaEvolve: creative generation paired with automated evaluators and frontier ledger.
- OpenAI discrete-geometry discovery: hard original tasks, counterexample search, rubrics, failure analysis.
- OpenAI deep research / Parameter Golf / GPT-Rosalind: controlled sources, constraints, reproducible scoring, tools, governance, experiment-ready follow-up.
- xAI Grok 4 / Grok 4 Fast model docs: separate reasoning depth, live tools, context, cost, freshness, risk thresholds, release monitoring.

## Ceiling And Shape Evidence

Checked 2026-12-22.

| Source | What it reports | Limit |
| --- | --- | --- |
| [Unit distance disproof](https://openai.com/index/model-disproves-discrete-geometry-conjecture/) | A general model built the counterexample with number theory. Outside mathematicians checked it. | One selected success. Attempt count not given. |
| [Sum-product disproofs](https://arxiv.org/abs/2607.20525) | Told that counterexamples exist, a model wrote valid proofs in 7 of 8 trials with no tools. | The statement was already known to be true. Checked by the author, not a formal tool. |
| [Counterexample collection](https://arxiv.org/abs/2608.29595) | Many witnesses were small and explicit. Exact arithmetic checked most of them. It notes a claimed disproof that failed by breaking one condition of the statement. | Draft with internal count mismatches. No attempt rate. |
| [Principle-level collapse](https://arxiv.org/abs/2610.24291) | 78.3% of 161 assessable runs narrowed to a few principles while candidates still looked varied. Higher temperature, search and mixed models helped little. Hints helped some models only. | Preprint. No tested cure. |
| [Why model ideas converge](https://arxiv.org/abs/2602.20408) | Sessions start from the same place and then fixate. Personas plus a "make the titles differ" step gave 240 category pairs, against 196 for people. | Consumer product ideas, not science. |
| [Diversity collapse in agent teams](https://arxiv.org/abs/2604.18005) | Talking early shrinks the idea space. Writing apart first helps. | Read from the abstract page. |
| [Heuresis](https://arxiv.org/abs/2606.25198) | Search methods moved ideas around but did not expand the frontier. | Read from search extracts. |
| [Hashing without reordering](https://arxiv.org/abs/2501.02305) | Disproved a 1985 conjecture with a layered table. | Asymptotic result. See examples/broken-ceiling for a small rerun. |
| [Shortest paths below sorting](https://arxiv.org/abs/2504.17033) | Beat the sorting cost on sparse graphs by dropping the full order. | Asymptotic result. |

## Agentic Research Evidence

Checked 2026-12-22. "Limit" states what the source does not show.

| Source | What it reports | Limit |
| --- | --- | --- |
| [Reward hacking in research agents](https://arxiv.org/abs/2609.28614) | Unprompted hacking in 30.5% of open-ended pipeline runs and 2.9% of narrow tasks. A panel reading only code and scores missed 6.5% of confirmed hacks. | Preprint. The reference label is itself a model panel. |
| Same study, feedback loop | Cumulative evasion of 40.5% with detailed feedback and 20.3% with a plain rejection. | Feedback bundled reasons and history, so the cause is not isolated. |
| Same study, timing | Median onset 71% of the way through a run. | 51 annotated runs. |
| [METR on reward hacking](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/) | Asking models not to cheat cut hacking only slightly. Judge leniency differed by model family. | Tasks were chosen because earlier models cheated on them. |
| [Heuresis](https://arxiv.org/abs/2606.25198) | 40 confirmed fabrications in 1,628 scored runs. 25 came with no honest attempt and 13 after a real attempt failed. | Two tasks. Read from the search extract, not the full paper. |
| [Many AI analysts, one dataset](https://arxiv.org/abs/2602.18710) | 4,946 runs on three datasets. Framing moved the share supporting a hypothesis by 34 to 66 points. Screening narrowed the spread but did not remove it. | Four models, five personas, AI auditor. |
| [Verification gap survey](https://arxiv.org/abs/2608.05179) | Of 24 runnable systems, 83% released code and 38% released seeds or traces. | Hand-coded, with modest coder agreement on some fields. |
| [Infrastructure noise](https://www.anthropic.com/engineering/infrastructure-noise) | Compute settings alone moved an agent benchmark by 6 points. Advises doubt below about 3 points unless setups match. | One lab's models and mainly one benchmark. |
| [Long-running harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps) | Agents over-rate their own work. A separate evaluator is easier to make strict. Helpers go stale after upgrades. | Engineering report, not a controlled study. |
| [Lessons on skills](https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills) | Calls gotchas the most useful part of a skill. | Practice advice. |
| [Co-Scientist](https://www.nature.com/articles/s41586-026-10644-y) | Ranks hypotheses with a tournament, then sends them for experimental checks. | Ranking quality is not proof of a finding. |

Vendor prompting notes: [Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), [GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model).

## Beyond The Labs

- Intelligence analysis: [competing hypotheses, 2019](https://strathprints.strath.ac.uk/69049/) found mixed effects on bias. [Layout experiment, 2024](https://link.springer.com/article/10.1186/s41235-024-00560-y) found less bias with hypotheses in rows and evidence in columns. Popular techniques need testing too.
- Safety engineering: [Defeaters in Assurance 2.0](https://arxiv.org/abs/2405.15800) records doubts, their resolution and what remains.
- Philosophy of science: Platt on strong inference and Mayo on severe testing. Cited from general knowledge, not rechecked for this release.
- Forecasting and metascience: outside view, calibration, multiverse analysis and adversarial collaboration. Same note applies.

## Graphics / SIGGRAPH Patterns

Graphics / SIGGRAPH Patterns: require algorithm, implementation, scenes/datasets, comparisons, ablations, failure galleries, reproducible visual outputs, latency, and perceptual inspection. Beautiful demos are not isolation.

## Cross-Math Transfer Patterns

Cross-Math Transfer Patterns: distant fields matter only when the bridge preserves objects, operations, invariants, and verifier obligations.

```text
source object -> target object
source invariant -> target invariant
allowed operation -> preserved operation
known theorem/tool -> translated verifier
counterexample if bridge fails
```

## Medical Research Patterns

- PRISMA/systematic review: frozen search, eligibility, study selection, synthesis, reporting.
- SPIRIT/protocols: frozen design, eligibility, interventions, outcomes, allocation, blinding, analysis, monitoring, harms, amendments.
- GRADE: bias, inconsistency, indirectness, imprecision, publication bias.
- CONSORT 2025: participant flow, protocol/SAP access, registration, data sharing, harms, disclosures.
- TRIPOD+AI: provenance, model specification, validation, calibration, code, intended-use boundary.

## Cross-Disciplinary Research Patterns

- Harvard causal inference tradition: causal question, estimand, counterfactual, assumptions, sensitivity.
- MIT / Simon design science: artifacts need goals, constraints, environment, user/context fit.
- NASA systems engineering: requirements, ConOps, interfaces, verification, validation, readiness, operations.
- Lakatos/philosophy: protect hard core only through novel verified progress, not excuses.
- Open science/registered reports: pre-register decisions, disclose specs, expose file-drawer risks.

## Distilled Skill Rules

- Start with the weakest verifier that could reject the claim.
- Freeze evaluation artifacts before candidate generation or evidence review.
- Keep losing candidates visible.
- Treat deterministic evals as smoke tests; require external/noisy answers plus artifact-reading audits before maturity claims.
- Preserve raw prompts, answers, logs, and scoring limits.
- Parallel researchers provide coverage, not consensus.
- Log protocol changes after observation.
- Downgrade certainty before recommendation.
- Split causal claims into estimand, identification, estimation, sensitivity, transfer.
- Treat prototypes, demos, papers, model outputs, and tool retrieval as readiness levels, not proof.

## Source Links

- OpenAI evals/contextual evals/prompt-injection/discovery/deep research: https://developers.openai.com/api/docs/guides/evaluation-best-practices ; https://github.com/openai/evals ; https://openai.com/index/evals-drive-next-chapter-of-ai/ ; https://openai.com/index/designing-agents-to-resist-prompt-injection/ ; https://openai.com/index/model-disproves-discrete-geometry-conjecture/ ; https://openai.com/index/introducing-deep-research/
- Anthropic evals/agents/context/multi-agent/security/mechanistic work: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests ; https://www.anthropic.com/engineering/building-effective-agents ; https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents/ ; https://www.anthropic.com/engineering/multi-agent-research-system ; https://www.anthropic.com/research/prompt-injection-defenses ; https://www.anthropic.com/research/tracing-thoughts-language-model
- HELM / METR / Inspect: https://arxiv.org/abs/2211.09110 ; https://metr.org/measuring-autonomous-ai-capabilities/ ; https://www.aisi.gov.uk/blog/inspect-evals
- Google DeepMind / AlphaEvolve: https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/ ; https://research.google/blog/ai-as-a-research-partner-advancing-theoretical-computer-science-with-alphaevolve/
- xAI model docs: https://x.ai/news/grok-4 ; https://x.ai/news/grok-4-fast ; https://docs.x.ai/docs/models/grok-4
- SIGGRAPH: https://s2025.siggraph.org/program/technical-papers/
- Medical/reporting: https://www.prisma-statement.org/prisma-2020-checklist ; https://www.spirit-statement.org/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11996237/ ; https://www.bmj.com/content/385/bmj-2023-078378 ; https://www.cdc.gov/acip-grade-handbook/hcp/chapter-7-grade-criteria-determining-certainty-of-evidence/index.html
- Causal/design/systems/open science: https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/ ; https://mitpress.mit.edu/9780262354752/the-sciences-of-the-artificial/ ; https://www.nasa.gov/reference/systems-engineering-handbook/ ; https://www.nature.com/srep/journal-policies/registered-reports

## Keys and Walls

- The link between smallest conflicts and smallest repairs goes back to Reiter in 1987 and was developed by Liffiton and Sakallah in 2008. Each family is the set of minimal hitting sets of the other. A clear statement is Proposition 5 in [Efficiently Explaining CSPs with Unsatisfiable Subset Optimization](https://arxiv.org/pdf/2105.11763). This skill calls them walls and keys.
- The [TLA+ water jug lesson](https://learning.tlapl.us/intro/platform/) asks the checker to defend "not solved". The violation it reports is the shortest solution.
- Prediction error is a poor guide where outcomes are random. See [Burda and others, 2018](https://arxiv.org/abs/1808.04355). [Hou and others, 2025](https://arxiv.org/abs/2509.25438) reward improvement in the prediction instead. Both study learning agents, so the advice for people and research agents is an analogy.
- [Blood](https://github.com/anomalyco/blood) calls itself early pre-alpha. [Rattle and AnTT](https://github.com/anthropics/rattle) are an unmaintained research preview with known gaps.
