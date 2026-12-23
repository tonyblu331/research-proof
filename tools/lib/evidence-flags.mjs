import { readFileSync } from "node:fs";
import { join } from "node:path";
import { sectionText } from "./answer-contracts.mjs";

const numbers = (text) => new Set((String(text).match(/\d+(?:[.,]\d+)*/g) ?? []).map((item) => item.replaceAll(",", "")));
const executed = /\b(?:i|we)\s+(?:ran|executed|measured|tested|reproduced|verified)\b|\b(?:runs?|tests?|benchmarks?)\s+(?:completed|passed|confirmed|succeeded)\b/;
const labelled = /\b(?:not run|not-run|hypothetical|illustrative|example|planned|would|if)\b/;

// Flags for a human reader. These never change a score: a derived total or a real tool run can trip them.
export function evidenceFlags(answer, evalCase, root) {
  const files = [...(evalCase.files ?? []), ...(evalCase.artifact_structural_expectations ?? []).map((check) => check.file)];
  const known = numbers([evalCase.prompt, ...files.map((file) => {
    try { return readFileSync(join(root, "skills", "research-proof", file), "utf8"); } catch { return ""; }
  })].join("\n"));
  const flags = [];
  for (const sentence of sectionText(answer, "Current Evidence").split(/(?<=[.!?])\s+|\n/)) {
    if (!sentence.trim() || labelled.test(sentence)) continue;
    const loose = [...numbers(sentence)].filter((item) => !known.has(item));
    if (loose.length) flags.push({ type: "untraced-number", values: loose, sentence: sentence.trim() });
    if (executed.test(sentence)) flags.push({ type: "unlogged-execution", sentence: sentence.trim() });
  }
  return flags;
}
