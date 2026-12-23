# Changelog

## 1.6.0-rc.5 - 2026-12-23

### Loose ideas, strict judge

- Second blind test: no clear difference again. All six agents beat the old methods under the test's own score, with or without the skill. That score left out math and memory, so several wins were not real. See evaluation/blind-test-2.
- Two modes become three rooms: Play, Clash and Pin. The ceiling steps are now pulls in any order. Only two stay required.
- New bill to run before claiming a win: the rival the user really runs, every cost, the user's hard limits, a scramble test and a look at the output. Each line comes from a mistake made in that test or right after it.
- New proof tools guide and a runnable kit in `proof`. `doors`, in Blood, finds the smallest sets of rules that break a ceiling and prints the way through. `floor`, in AnTT, proves a bound for every size.
- New models: keys and walls, say it backwards, learning over surprise, and a table of methods that contradict each other with the question between them.
- None of this has been tested against agents working without the skill.

## 1.6.0-rc.4 - 2026-12-22

### After the first blind test

- rc.3 showed no clear benefit over the same model without the skill. On one of two problems all three skill agents did worse. See evaluation/blind-test-1.
- The agents skipped most discovery steps, so ten steps are now six and each note is one line.
- New stop before polishing: note the floor, the gap and the assumption every try shares, then build a second shape that breaks it.
- These changes are untested.

## 1.6.0-rc.3 - 2026-12-22

### After the litmus test

- The bar is now to surpass the best rival, tuned for each setting, on every cost that matters.
- New advice from four locked claims that missed their strict rules: size new shapes with a model, use rules that adapt, rerun wins where things get harder, and count failed claims.
- The example gains the full run, its judge, specs and results. The shape itself is old. The run also disproved the four-probe lead from rc.2 on a larger table.
- `shapes.mjs` flagged the tuning log as collapsed and left the varied log alone, as intended. One case, so its cutoffs are still uncalibrated.

## 1.6.0-rc.2 - 2026-12-22

### Break ceilings first

- The skill now opens with discovery. Explore and Prove are separate modes, so new ideas are not judged by proof rules too soon.
- New ceiling-breaking guide: take a limit apart, try each assumption, make new shapes, keep the search from shrinking, assume it already fell, and tell a real crack from a trick.
- `scripts/shapes.mjs` counts the shapes behind a list of ideas. It flags a collapsed or flat search, thin shapes and untried pairs. Its cutoffs are defaults, not calibrated values.
- Seven discovery models join the mental models guide.
- Explore answers have their own short format. Full proof reports keep their headings.
- A runnable example replays a broken 1985 hashing conjecture and tests one further shape.

### Check the agent as well as the result

- New agentic research guide. It covers the run contract, warning signs, allowed status by review depth, feedback that does not teach the detector, long runs and retesting after a model change.
- New mental models guide, picked by symptom. It replaces a list in the operations reference that mostly restated methods.
- New methods for rival hypotheses, multiverse analysis, forecasts, judge validation, defeaters and adversarial collaboration.
- The core skill gains six gotchas. It grows from 3,965 to 7,806 bytes, mostly for discovery.
- `scripts/freeze.mjs` locks evaluator files, checks them and audits an attempt log. A worker that can edit the lock can lock again, so keep the printed digest elsewhere.

### Evaluation fixes

- The grader only read bare headings such as `Claim`. The same answers with `## Claim`, bold, numbered or colon headings fell from 100% to 45.6% on the 47 existing cases. All of these styles now score the same.
- Answers with invented results still scored 100%, because the grader matches words. New review flags list numbers and execution claims that do not trace to the task. Flags do not change scores. A person has to read them.
- The scorer version moves from 3 to 4. Do not compare scores across versions. Regrade saved answers instead.
- Eleven new cases. Five cover false impossibility, proven bounds, shape collapse, early kills and altered statements. Six cover self-certified metrics, feedback leaks, forking paths, unequal compute, untested judges and stale harness parts. The registry now has 58 cases.

### Not measured

The deterministic cases check the harness. They do not show that a model finds more with the skill. The first blind test of rc.3 found no clear difference. A stable release needs a better result on harder, fresh problems. The review-depth ladder is a policy choice.

### Fixed

- Author name corrected to Tony Bonet in the skill, plugin and marketplace files.

## 1.5.0 - 2026-12-11

### Check the same problem in different forms

- Change an input representation that should preserve the answer. Verify the expected relation and measure cost separately. Keep exploratory stress tests separate from fresh confirmation.
- Count each task once per difficulty across named variants. Require the same attempt to pass every planned form. Existing ungrouped inputs still work.
- For quick decisions aim for 35 words, keep essential caveats and cross-check numerical claims against calculations. Full reports retain their sections.

### Evaluation fixes

- All 47 typo prompts now differ from the originals. The wrapper keeps the task and quoted evidence intact.
- Mixed-language and JSON exports no longer add proof-specific hints. Regenerate noisy packs before comparing versions. Schema 3 is unchanged.

### What we measured

Two masked reviewers per answer assessed three runs of each condition. On 12 questions the final regression replay scored 36/36 for both versions and 35/36 unaided. Median memo length was 32 words for 1.5 versus 41 for 1.4. All conditions passed six of six Python implementation suites. This replay reused the original comparator submissions.

Six fresh follow-up questions yielded 18/18 for 1.5, 17/18 for 1.4 and 15/18 unaided under strict grading. One cluster-randomization question explains the differences. Accepting either reviewer ties all three. These checks support release readiness. They do not establish broad superiority or real GPU performance.

### Packages

Download the standalone skill or Claude Code plugin and verify both archives with SHA256SUMS. The source and plugin copies use the same instructions.

## 1.4.0 - 2026-12-11

### Find where a result breaks

- Vary one constraint, reduce a failure to a small example and test a different mechanism. Check for recovery beyond the first miss. Reserve unseen tasks for confirmation.
- Compare first, any and all attempts by difficulty with `tools/characterize.mjs`. Pass `--roster plan.json` to reject missing, duplicated or substituted pairs.
- Keep the decision visible in short answers. Core instructions shrink from 8,092 to 4,119 bytes compared with 1.3.0. Detailed protocols load on demand.

### Migration for evaluation runners

External packs now use schema 3. Generate separate candidate and `--baseline-only` packs. Rows contain only ID, prompt and public fixture paths. Use `--diagnostic` for grading hints and original prompts. Historical guided scores cannot establish blind performance. The source eval registry remains schema 2.

### Verification and packages

The 47 deterministic cases check the harness. The 17 tooling tests cover export isolation, retries and roster integrity. One paired Spanish booking scenario caught duplicate side effects in both versions. Behavioral lift remains unmeasured.

Use the standalone skill or Claude Code plugin, both at 1.4.0. Verify the downloaded archives with `sha256sum -c SHA256SUMS` from the same folder.

## 1.3.0 - 2026-06-01

### Improved

- Makes method choice more explicit without adding a longer answer template.
- Asks for concrete method-specific moves in the proof ladder.
- Keeps compact and schema-style answers from dropping raw evidence or rejected shortcuts.
- Adds cleaner guidance for reusable eval helpers, artifact expectations, and decision consistency.
- Refreshes references for causal attribution, source review, clinical evidence review, design research, and cross-domain transfer.
- Updates the Claude Code plugin manifest to `1.3.0`.

## 1.2.0 - 2026-05-28

### Improved

- Prevents reports from claiming more than the raw evidence supports.
- Checks artifact references against CSV/JSON data, not just text.
- Detects reports that say `OPEN` but later imply `closed`, `implemented`, or `ship`.
- Expands the evaluation suite from 28 to 33 cases.
- Moves detailed guidance into reference files loaded only when needed.
- Updates the Claude Code plugin manifest to `1.2.0`.
