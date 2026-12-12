import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const metrics = ["first", "any", "all"];
function validateOutcomes(outcomes, k) {
  if (!Array.isArray(outcomes) || outcomes.length !== k ||
      !Array.from(outcomes).every(x => typeof x === "boolean")) throw Error("Expected k boolean outcomes per arm");
}

function score(outcomes) {
  return { first: outcomes[0], any: outcomes.some(Boolean), all: outcomes.every(Boolean) };
}

function pairKey({ task, level, variant }, grouped) {
  if (typeof task !== "string" || !task.trim() || task !== task.trim() || !Number.isFinite(level))
    throw Error("Expected task ID and numeric level");
  if (grouped && (typeof variant !== "string" || !variant.trim() || variant !== variant.trim()))
    throw Error("Every transformed row needs a variant");
  return JSON.stringify([level, task, variant]);
}

// Paired descriptive counts. Never estimate a threshold from a noisy sweep.
export function characterize({ k, rows }, roster) {
  if (!Number.isSafeInteger(k) || k < 1 || !Array.isArray(rows) || !rows.length)
    throw Error("Expected positive integer k and nonempty rows");
  if (roster !== undefined && (!Array.isArray(roster) || !roster.length)) throw Error("Empty roster");
  const hasVariant = row => row.variant !== undefined;
  const grouped = rows.some(hasVariant) || roster?.some(hasVariant);
  if (grouped && !roster) throw Error("Variants require an independent roster");
  const expected = new Set();
  for (const row of roster ?? []) {
    const key = pairKey(row, grouped);
    if (expected.has(key)) throw Error("Duplicate roster entry " + key);
    expected.add(key);
  }
  const seen = new Set(), tasks = new Map(), levels = new Map();
  for (const row of rows) {
    const key = pairKey(row, grouped);
    if (seen.has(key)) throw Error("Duplicate pair " + key);
    if (roster && !expected.delete(key)) throw Error("Unexpected pair " + key);
    seen.add(key);
    const { task, level, baseline, candidate } = row;
    validateOutcomes(baseline, k);
    validateOutcomes(candidate, k);
    const id = JSON.stringify([level, task]);
    if (!tasks.has(id)) tasks.set(id, { level, task, baseline: baseline.slice(), candidate: candidate.slice(), count: 1 });
    else {
      // A given attempt must pass every form. Different lucky attempts cannot combine.
      const prior = tasks.get(id);
      prior.count++;
      for (let i = 0; i < k; i++) {
        prior.baseline[i] &&= baseline[i];
        prior.candidate[i] &&= candidate[i];
      }
    }
  }
  if (expected.size) throw Error("Missing pairs " + [...expected].join(", "));
  for (const { task, level, baseline, candidate, count } of tasks.values()) {
    if (grouped && count < 2) throw Error("Need at least two variants for " + task);
    const a = score(baseline), b = score(candidate);
    if (!levels.has(level)) levels.set(level, { level, tasks: 0 });
    const group = levels.get(level);
    group.tasks++;
    for (const metric of metrics) {
      const counts = group[metric] ??= { baseline: 0, candidate: 0, gains: 0, losses: 0 };
      if (a[metric]) counts.baseline++;
      if (b[metric]) counts.candidate++;
      if (!a[metric] && b[metric]) counts.gains++;
      if (a[metric] && !b[metric]) counts.losses++;
    }
  }
  return { ...(grouped ? { variantRows: rows.length } : {}), k, rosterChecked: roster !== undefined, levels: [...levels.values()].sort((a,b) => a.level - b.level) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 2 || args[0] !== "--roster"))
    throw Error("Usage: node tools/characterize.mjs [--roster plan.json] < results.json");
  const roster = args.length ? JSON.parse(readFileSync(args[1], "utf8")) : undefined;
  console.log(JSON.stringify(characterize(JSON.parse(readFileSync(0, "utf8")), roster), null, 2));
}
