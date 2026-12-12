import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const metrics = ["first", "any", "all"];
function score(outcomes, k) {
  if (!Array.isArray(outcomes) || outcomes.length !== k ||
      !outcomes.every(x => typeof x === "boolean")) throw Error("Expected k boolean outcomes per arm");
  return { first: outcomes[0], any: outcomes.some(Boolean), all: outcomes.every(Boolean) };
}

// Paired descriptive counts. Never estimate a threshold from a noisy sweep.
export function characterize({ k, rows }) {
  if (!Number.isSafeInteger(k) || k < 1 || !Array.isArray(rows) || !rows.length)
    throw Error("Expected positive integer k and nonempty rows");
  const seen = new Set(), levels = new Map();
  for (const { task, level, baseline, candidate } of rows) {
    if (typeof task !== "string" || !task.trim() || task !== task.trim() || !Number.isFinite(level))
      throw Error("Expected task ID and numeric level");
    const key = JSON.stringify([level, task]);
    if (seen.has(key)) throw Error("Duplicate pair " + key);
    seen.add(key);
    const a = score(baseline, k), b = score(candidate, k);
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
  return { k, levels: [...levels.values()].sort((a,b) => a.level - b.level) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(characterize(JSON.parse(readFileSync(0, "utf8"))), null, 2));
