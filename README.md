# Research Proof

[![Claude Code Marketplace](https://img.shields.io/badge/Claude%20Code-marketplace-5A32A3?logo=anthropic&logoColor=white)](#claude-code-plugin) [![skills.sh](https://skills.sh/b/tonyblu331/research-proof)](https://skills.sh/tonyblu331/research-proof)

**Discover what could exist. Prove what actually works.**

Investigate possibility spaces, challenge assumptions, discover conditional ceilings, run discriminating experiments, and pressure-test research claims before committing to an expensive architecture.

## Why this exists

Agents are too eager to implement. We shouldn't only benchmark what we have built. We should experimentally investigate what could exist.

Explore mechanisms, then go deep on one question. Freeze the verifier, seek counterexamples, charge hidden costs, and require transfer. References guide the method, not the verdict.

### The research manifesto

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

The fastest algorithm is sometimes the one you discover you never needed to execute.

Don't benchmark your way into the wrong architecture.

![Research Proof image generation concept](assets/research-proof-imagegen.png)

## New in 1.6.0 (release candidate)

**Loose ideas, strict judge.** Three rooms: Play, Clash and Pin. Methods that contradict each other are put to work instead of tidied away. A checker is asked to prove "this can't be done", and when it fails, its counterexample is the new design.

Two blind tests so far found no clear benefit over the same model without the skill. This version is the answer to those and is untested. See [test 1](evaluation/blind-test-1/README.md) and [test 2](evaluation/blind-test-2/README.md).

**Built to break ceilings.** Most limits are beliefs, records or habits. Even a real theorem only rules inside its assumptions. 1.6 puts that first.

1. Note the ceiling and what holds it up.
2. Find structure it ignores and get one working break.
3. Stop before polishing. Note the floor, the gap and the assumption every try shares.
4. Build a second shape that breaks that assumption and give it a fair run.
5. Prove what held.

- [Ceiling breaking](skills/research-proof/references/ceiling-breaking.md) has the doors, shape moves, agent crew and real ceilings that fell.
- [Mental models](skills/research-proof/references/mental-models.md) are picked by symptom. Some of them contradict each other on purpose.
- [Proof tools](skills/research-proof/references/proof-tools.md) and the runnable [proof kit](skills/research-proof/proof/README.md), in Blood and AnTT, find the smallest sets of rules that break a ceiling and prove the floor under it.
- [A broken ceiling you can run](examples/broken-ceiling/README.md) replays a 2025 result, then uses the method to surpass its probe counts at real sizes. The failed claims are included.
- [Agentic research](skills/research-proof/references/agentic-research.md) covers runs where the agent also writes the evidence.

Catch a search that only looks varied:

```sh
node skills/research-proof/scripts/shapes.mjs ideas.jsonl --window 20
```

Lock the evaluator before a run and check it after:

```sh
node skills/research-proof/scripts/freeze.mjs lock --out lock.json eval/ holdout.csv
node skills/research-proof/scripts/freeze.mjs check lock.json --digest <printed digest>
node skills/research-proof/scripts/freeze.mjs audit attempts.jsonl --planned 20
```

**Does it help?** Not shown yet. In a [first blind test](evaluation/blind-test-1/README.md) rc.3 made no clear difference. rc.4 changes the steps the agents skipped and has not been tested.

## Research Proof 1.5.0

[Frontier Discovery](skills/research-proof/references/frontier-discovery.md) locates the strongest known result and the next result that would move it. Investigate that gap; widen only for decision-changing evidence. The manifesto is a toolkit, not eight mandatory steps.

### Would the same problem still pass?

A scheduler runs six times faster on random inputs. Rename every job and shuffle the dependency list. The schedules may differ, but each must obey the dependencies and attain the same optimal cost. Check the answers against an independent solver on small cases. Measure runtime separately. A timeout can invalidate the speed claim even when every completed answer is correct.

For a short review, ask for a go/no-go decision and the single most informative test. For detailed work, ask for a full proof report.

### Where does it break?

Ask “At what dependency depth does this agent lose a requirement? Find a minimal failure, change one mechanism and confirm on fresh projects at equal cost.”

For a paired sweep, run the following synthetic example from the repository root.

```sh
echo '{"k":2,"rows":[{"task":"a","level":8,"baseline":[true,false],"candidate":[false,true]}]}' | node tools/characterize.mjs
```

Each row pairs the same task at the same difficulty. Supply exactly k ordered, independently reset attempts per arm. Here both systems succeed once, the candidate loses on the first attempt and neither succeeds consistently. The tool counts tasks passing first, any and all attempts, with paired gains and losses per level. It makes no significance or threshold claim. Check judge validity, costs and independence separately. Count valid task timeouts as failures. Repair invalid infrastructure runs before scoring and retain the incident log.

Method sources include [Anthropic on agent evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), [METR on reliability curves](https://metr.org/time-horizons/), [OpenAI on coding evaluation noise](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) and [DeepMind on evaluator-guided search](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/). These inform the protocol. The [1.5 release notes](CHANGELOG.md) report the masked comparison and its limits.

### Run a fair comparison

Freeze a separate plan such as `[{"task":"a","level":8}]` and run `node tools/characterize.mjs --roster plan.json < results.json`. Without that file the report marks roster coverage unchecked.

To compare equivalent inputs, include a named `variant` on every row and in a separate roster. Each task at each level needs at least two forms. Use the same submitted implementation at the same attempt index across forms. Score each form against the declared invariant and budget before aggregation.

```sh
echo '[{"task":"schedule","level":8,"variant":"base"},{"task":"schedule","level":8,"variant":"renamed"}]' > plan.json
echo '{"k":2,"rows":[
  {"task":"schedule","level":8,"variant":"base","baseline":[true,false],"candidate":[true,false]},
  {"task":"schedule","level":8,"variant":"renamed","baseline":[false,true],"candidate":[true,false]}
]}' | node tools/characterize.mjs --roster plan.json
```

This counts one task. The baseline solves each form on a different attempt, so it has zero joint successes. The candidate solves both on attempt one. Keep ungrouped rows for unrelated tasks. The tool checks roster coverage and aggregates booleans. It cannot establish semantic equivalence or verify that attempts were aligned.

Generate separate packs for independent sessions. Attach the listed public fixtures to both arms. Keep evaluator files private. See the [behavioral protocol](skills/research-proof/references/behavioral-run-protocol.md) for full installation comparisons.

```sh
node tools/create-research-eval-pack.mjs --baseline-only > baseline.json
node tools/create-research-eval-pack.mjs > candidate.json
```

**Migration.** Regenerate noisy packs for 1.5. The wrappers preserve embedded evidence and omit grading cues. External packs use schema 3. Use `--diagnostic` for guided debugging. Historical guided scores do not establish blind performance. See the [release notes](CHANGELOG.md).

## Install

```powershell
npx skills add tonyblu331/research-proof --skill research-proof
```

Global install:

```powershell
npx skills add tonyblu331/research-proof --skill research-proof -g
```

List available skills before installing:

```powershell
npx skills add tonyblu331/research-proof --list
```

Manual install:

```powershell
git clone https://github.com/tonyblu331/research-proof.git
```

Then copy `skills/research-proof` into your agent's skills directory.

## Claude Code Plugin

This repo is a Claude Code marketplace. Install it with:

```powershell
claude plugin marketplace add tonyblu331/research-proof
claude plugin install research-proof-plugin@research-proof
```

Invoke it with:

```text
/research-proof-plugin:research-proof
```

The plugin wrapper lives here:

```text
.claude-plugin/marketplace.json
plugins/research-proof-plugin/
  .claude-plugin/plugin.json
  skills/research-proof/
```

Local plugin test:

```powershell
claude plugin marketplace add .\
claude --plugin-dir .\plugins\research-proof-plugin
```

Optional local checks:

```powershell
node .\tools\validate-research-skill.mjs
claude plugin validate .
claude plugin validate .\plugins\research-proof-plugin
```

## Use It For

Use Research Proof when a claim is promising but still vague, or when the right question or mechanism has not been discovered yet:

```text
Use research-proof to pressure-test this claim: our agent loop can improve a prompt library overnight without human review.
```

Good fits:

- limits everyone accepts but nobody has questioned lately
- searches where every idea looks the same
- experimental exploration before architecture commitments
- research roadmaps
- benchmark reviews
- proof ladders
- cross-domain mathematical transfer
- evaluator-gated loops
- research TDD scenarios
- clinical or intervention evidence questions
- systematic reviews and evidence-certainty checks
- causal inference and observational-data claims
- mathematical innovation by borrowing invariants, constructions, or proof tools from distant fields
- SIGGRAPH-style artifact, rendering, simulation, and perceptual-system claims
- tool-grounded scientific workflows and live-source research claims
- clinical AI reporting, calibration, validation, and deployment-readiness claims
- design research and prototype-readiness claims
- research-program strategy and funding decisions
- adversarial follow-up tests
- audits of autonomous research agents and model judges

## Tiny Before / After Examples

### Vague benchmark claim

Before:

```text
Our new retrieval strategy beats the baseline.
```

After:

```text
Claim: On frozen dataset D, candidate retrieval C beats baseline B only if answer accuracy improves by at least 5 points, p95 latency stays under budget, and no added manual labeling is required.
Rejection Gates: Reject if the evaluator changes, wins only on visible examples, hides latency cost, or fails a held-out query family.
```

### Messy research paper claim

Before:

```text
This paper proves the method generalizes.
```

After:

```text
Claim: The paper supports generalization only for domain D, metric M, and comparison B used in the study.
Enemy Terms: Dataset leakage, weak baselines, missing ablations, narrow distribution, and author interpretation separated from measured results.
```

### Agent loop claim

Before:

```text
The agent can improve the repo by looping on issues overnight.
```

After:

```text
Verifier Boundary: Freeze issues, tests, budgets, writable files, and review authority before the loop starts.
Rejection Gates: Reject if the agent edits the verifier, creates duplicate work, exceeds budget, needs manual cleanup, or cannot reproduce the ledger from evidence.
```

## What It Produces

Full proof reports use these headings. Brief answers can compress the evidence, rejected shortcut and next test.

```text
Claim
Verifier Boundary
Baseline / Candidate Family
Current Evidence
Enemy Terms
Rejection Gates
Proof Ladder / Transfer Path
Verdict
Proof Ledger Decision
Next Pressure
```

Evidence is labeled as `PROVEN`, `SUPPORTED`, `REJECTED`, or `OPEN`.

## Not a magic proof machine

Repo evidence is not universal proof. Research Proof improves research discipline by making the claim, verifier, rejection gates, hidden costs, and ledger explicit, but transfer still needs held-out or production-style validation.

That honesty is part of the product.

## Quick Example

Messy claim:

```text
Our autonomous loop can improve a prompt library overnight without human review.
```

Research Proof rewrite:

```text
Claim
For prompt set D and baseline B, candidate loop C wins only if held-out task score improves by +5% while latency, token cost, regressions, and human review stay within budget.

Verifier Boundary
The evaluator, held-out tasks, scoring rubric, and regression set are frozen before the loop starts. The candidate can edit prompts only. It cannot inspect held-out answers, change tests, widen budgets, or mark its own outputs as accepted.

Rejection Gates
Reject if the candidate changes the evaluator, fails regression, exceeds token budget, improves only visible tasks, or requires manual cleanup.

Verdict
OPEN until it wins the frozen harness and survives transfer.

Proof Ledger Decision
CONTINUE with a controlled comparison.

Next Pressure
Run a transfer test on a new prompt family with the same scoring rules.
```

See [`examples/fuzzy-claim-proof-ledger.md`](examples/fuzzy-claim-proof-ledger.md) for the full worked example.

## Distribution

This repository ships the same skill through Claude Code plugins and the open `skills` CLI. The source of truth is `skills/research-proof`; the plugin skill directory is a distribution copy kept in sync by the repo checks.

- Source: [github.com/tonyblu331/research-proof](https://github.com/tonyblu331/research-proof)
- Releases: [github.com/tonyblu331/research-proof/releases](https://github.com/tonyblu331/research-proof/releases)

## Repository Layout

```text
assets/
examples/
plugins/research-proof-plugin/
skills/research-proof/
  SKILL.md
  evals/evals.json
  references/
  scripts/{shapes,freeze}.mjs
tools/
  lib/
  validate-research-skill.mjs
.github/
```

## License

MIT
