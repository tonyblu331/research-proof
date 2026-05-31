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
