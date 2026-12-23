#!/usr/bin/env node
// Track the shapes behind ideas, so a search that only looks varied gets caught.
//   node shapes.mjs ideas.jsonl [--window 20] [--grow 3] [--lower]
// One JSON line per try, in order:
//   {"id":1,"shape":{"state":"...","move":"...","trade":"...","breaks":"..."},"score":0.4}
// The defaults are starting points, not calibrated cutoffs.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const clean = (value) => String(value).toLowerCase().replace(/[\s_-]+/g, " ").trim();

export function parseIdeas(text) {
  const ids = new Set();
  return text.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => {
    const row = JSON.parse(line);
    const where = `line ${index + 1}`;
    if (row.id === undefined || ids.has(String(row.id))) throw new Error(`${where}: needs a unique id`);
    ids.add(String(row.id));
    const axes = Object.entries(row.shape ?? {});
    if (!axes.length) throw new Error(`${where}: needs a shape with at least one part`);
    if (row.score !== undefined && !Number.isFinite(row.score)) throw new Error(`${where}: score must be a number`);
    const shape = Object.fromEntries(axes.map(([axis, value]) => [clean(axis), clean(value)]).sort(([a], [b]) => (a < b ? -1 : 1)));
    return { id: row.id, shape, key: JSON.stringify(shape), score: row.score };
  });
}

// Effective count: 1 when one shape takes every try, n when n shapes share them equally.
export function effectiveCount(keys) {
  const counts = new Map();
  for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1);
  const squares = [...counts.values()].reduce((sum, count) => sum + (count / keys.length) ** 2, 0);
  return keys.length ? 1 / squares : 0;
}

export function mapShapes(ideas, { window = 20, grow = 3, lower = false } = {}) {
  if (!ideas.length) throw new Error("no ideas found");
  const better = (a, b) => (lower ? a < b : a > b);
  const groups = new Map();
  let best;
  let sinceBest = 0;
  for (const idea of ideas) {
    const group = groups.get(idea.key) ?? { shape: idea.shape, ids: [], best: null };
    group.ids.push(idea.id);
    if (idea.score !== undefined) {
      if (group.best === null || better(idea.score, group.best)) group.best = idea.score;
      if (best === undefined || better(idea.score, best)) { best = idea.score; sinceBest = 0; } else sinceBest += 1;
    }
    groups.set(idea.key, group);
  }
  const recent = ideas.slice(-window).map((idea) => idea.key);
  const recentShapes = effectiveCount(recent);
  const leader = [...new Set(recent)].sort((a, b) => recent.filter((key) => key === b).length - recent.filter((key) => key === a).length)[0];
  const flat = best !== undefined && sinceBest >= window;
  const narrow = recent.length >= window && recentShapes < 2;

  const values = {};
  for (const { shape } of ideas) for (const [axis, value] of Object.entries(shape)) (values[axis] ??= new Set()).add(value);
  const axes = Object.keys(values).sort();
  const untried = [];
  for (let i = 0; i < axes.length; i += 1)
    for (let j = i + 1; j < axes.length; j += 1)
      for (const a of values[axes[i]])
        for (const b of values[axes[j]])
          if (!ideas.some(({ shape }) => shape[axes[i]] === a && shape[axes[j]] === b)) untried.push({ [axes[i]]: a, [axes[j]]: b });

  let advice = "Keep going.";
  if (narrow && flat) advice = "Collapsed and flat. Ban the leading shape for a round and open a different door.";
  else if (narrow) advice = "One shape is taking over. Fund another before it crowds the rest out.";
  else if (flat) advice = "Flat with several shapes. Grow a thin one or question the ceiling itself.";
  return {
    ideas: ideas.length,
    shapes: groups.size,
    recent_effective_shapes: Number(recentShapes.toFixed(2)),
    leading_shape: JSON.parse(leader),
    best: best ?? null,
    scored_tries_since_best: sinceBest,
    advice,
    thin_shapes: [...groups.values()].filter((group) => group.ids.length < grow).map(({ shape, ids, best: top }) => ({ shape, tries: ids.length, best: top })),
    untried_pairs_total: untried.length,
    untried_pairs: untried.slice(0, 20),
  };
}

function main(args) {
  const take = (flag, fallback) => {
    const index = args.indexOf(flag);
    if (index === -1) return fallback;
    const value = Number(args.splice(index, 2)[1]);
    if (!Number.isInteger(value) || value < 1) throw new Error(`${flag} must be a positive whole number`);
    return value;
  };
  const window = take("--window", 20);
  const grow = take("--grow", 3);
  const lower = args.includes("--lower");
  const files = args.filter((arg) => arg !== "--lower");
  if (files.length !== 1 || files[0].startsWith("--")) throw new Error("use: shapes.mjs ideas.jsonl [--window 20] [--grow 3] [--lower]");
  console.log(JSON.stringify(mapShapes(parseIdeas(readFileSync(files[0], "utf8")), { window, grow, lower }), null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 2; }
}
