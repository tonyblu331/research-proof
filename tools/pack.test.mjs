import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const pack = (...args) => JSON.parse(execFileSync(process.execPath,
  ["tools/create-research-eval-pack.mjs", ...args], { encoding: "utf8" }));

for (const variant of ["clean", "typo", "mixed-language", "json-pressure"]) {
  test("same public inputs without grading hints: " + variant, () => {
    const args = ["--prompt-variant", variant];
    const a = pack(...args, "--baseline-only"), b = pack(...args);
    assert.deepEqual(a.evals, b.evals);
    assert.equal(a.compact_rules, undefined);
    assert.equal(b.compact_rules, readFileSync("skills/research-proof/SKILL.md", "utf8").split("---\n").slice(2).join("---\n").trim());
    for (const row of b.evals) {
      assert.deepEqual(Object.keys(row).sort(), ["files","id","prompt"]);
      assert.ok(row.files.every(file => file.startsWith("evals/fixtures/")));
    }
    assert.ok(b.evals.find(row => row.id === 30).files.includes("evals/fixtures/evidenceref-cube.csv"));
  });
}
test("diagnostic packs are marked and retain hints", () => {
  const diagnostic = pack("--diagnostic", "--ids", "14");
  assert.equal(diagnostic.mode, "diagnostic");
  assert.ok(diagnostic.evals[0].case_pressure);
});
