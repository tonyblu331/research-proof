# Changelog

## 1.5.0-rc.1

- For fragile performance claims, test a change that preserves the expected result. Check output quality and resource use separately. Keep exploratory stress tests distinct from fresh confirmation.
- Count equivalent variants once per task and difficulty. Supply a roster with matching variant names. An attempt passes only if that same attempt passes all forms. Existing ungrouped input stays compatible.
- Aim for 45 words for quick decisions while retaining the evidence, caveat and next check. Full reports keep their existing structure.
- In a small targeted comparison, two masked reviewers agreed on all 30 answers across five questions repeated three times. The candidate met the selected criteria in 14/15 answers versus 11/15 for 1.4. Median length was 40 versus 53 words. Two gains came from a rubric explicitly rewarding the new perturbation method. Other valid stress tests could miss that criterion. General improvement remains unverified.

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
