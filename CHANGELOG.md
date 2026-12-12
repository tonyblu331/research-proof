# Changelog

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
