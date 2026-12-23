import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildWithSkillAnswer, parseLedgerDecision, parseVerdictStatus, sectionText } from "./lib/answer-contracts.mjs";
import { evidenceFlags } from "./lib/evidence-flags.mjs";
import { grade } from "./lib/scorer.mjs";

const root = process.cwd();
const { evals } = JSON.parse(readFileSync("skills/research-proof/evals/evals.json", "utf8"));
const headings = ["Claim", "Selected Method", "Verifier Boundary", "Baseline / Candidate Family", "Current Evidence", "Enemy Terms", "Rejection Gates", "Proof Ladder / Transfer Path", "Verdict", "Prompt-Injection Boundary", "Proof Ledger Decision", "Next Pressure"];
const restyle = (answer, style) => answer.split("\n").map((line) => headings.includes(line) ? style(line) : line).join("\n");
const passed = (answer, evalCase) => grade(answer, evalCase, root).expectations.map((item) => item.passed);

for (const [name, style] of Object.entries({
  markdown: (heading) => `## ${heading}`,
  bold: (heading) => `**${heading}**`,
  numbered: (heading) => `1. ${heading}`,
  colon: (heading) => `${heading}:`,
  "bold colon": (heading) => `**${heading}:**`,
})) {
  test(`the same answer scores the same with ${name} headings`, () => {
    for (const evalCase of evals) {
      const answer = buildWithSkillAnswer(evalCase);
      assert.deepEqual(passed(restyle(answer, style), evalCase), passed(answer, evalCase), `eval ${evalCase.id}`);
    }
  });
}

test("inline headings and marked decisions parse", () => {
  const answer = "**Claim:** A beats B.\n**Verdict:** OPEN\n### Proof Ledger Decision\n**REFINE** because the check is new.\nNext Pressure: rerun";
  assert.equal(sectionText(answer, "Claim"), "a beats b.");
  assert.equal(parseVerdictStatus(answer), "OPEN");
  assert.equal(parseLedgerDecision(answer), "REFINE");
  assert.equal(sectionText(answer, "Next Pressure"), "rerun");
});

test("prose that mentions a heading does not start a section", () => {
  assert.equal(sectionText("Claim\nThe claim is narrow.\nVerdict depends on the holdout.\nVerdict\nOPEN", "Claim"), "the claim is narrow.\nverdict depends on the holdout.");
});

test("invented results are flagged and honest ones are not", () => {
  const evalCase = evals.find((item) => item.id === 50);
  const flags = (evidence) => evidenceFlags(`## Current Evidence\n${evidence}\n## Verdict\nOPEN`, evalCase, root).map((flag) => flag.type);
  assert.deepEqual(flags("Model B leads by 2.4 points with three times the memory. Matched rerun: NOT RUN."), []);
  assert.deepEqual(flags("All 40 runs completed and B won by 31%."), ["untraced-number", "unlogged-execution"]);
  assert.deepEqual(flags("We reproduced the gain."), ["unlogged-execution"]);
});
