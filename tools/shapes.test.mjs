import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { effectiveCount, mapShapes, parseIdeas } from "../skills/research-proof/scripts/shapes.mjs";

const rows = (items) => parseIdeas(items.map((item, id) => JSON.stringify({ id, ...item })).join("\n"));
const tile = { state: "grid", move: "tile" };

test("effective count reads one leader and an even split", () => {
  assert.equal(effectiveCount(["a", "a", "a"]), 1);
  assert.equal(effectiveCount(["a", "b", "c", "d"]), 4);
});

test("spelling and part order do not create new shapes", () => {
  const map = mapShapes(rows([{ shape: { state: "Flat Table", move: "random-probe" } }, { shape: { move: "random probe", state: "flat_table" } }]));
  assert.equal(map.shapes, 1);
});

test("many variants of one idea with no gain are called collapsed", () => {
  const map = mapShapes(rows([{ shape: { state: "tree", move: "split" }, score: 1 }, ...Array.from({ length: 10 }, (_, index) => ({ shape: tile, score: index === 0 ? 5 : 4 }))]), { window: 8 });
  assert.match(map.advice, /^Collapsed/);
  assert.deepEqual(map.leading_shape, { move: "tile", state: "grid" });
});

test("a varied search that still improves is left alone", () => {
  const map = mapShapes(rows(Array.from({ length: 12 }, (_, index) => ({ shape: { state: `s${index % 4}`, move: "m" }, score: index }))), { window: 8 });
  assert.equal(map.advice, "Keep going.");
});

test("a short log is not called collapsed", () => {
  assert.equal(mapShapes(rows([{ shape: tile, score: 1 }])).advice, "Keep going.");
});

test("lower scores can be better", () => {
  const items = rows([{ shape: tile, score: 9 }, { shape: tile, score: 3 }, { shape: tile, score: 5 }]);
  assert.equal(mapShapes(items, { lower: true }).best, 3);
  assert.equal(mapShapes(items).best, 9);
});

test("untried pairs and thin shapes are listed", () => {
  const map = mapShapes(rows([{ shape: { state: "a", move: "x" } }, { shape: { state: "b", move: "y" } }]));
  assert.deepEqual(map.untried_pairs, [{ move: "x", state: "b" }, { move: "y", state: "a" }]);
  assert.equal(map.thin_shapes.length, 2);
});

test("bad rows and empty files fail clearly", (t) => {
  assert.throws(() => parseIdeas('{"id":1}'), /needs a shape/);
  assert.throws(() => parseIdeas('{"id":1,"shape":{"a":"b"}}\n{"id":1,"shape":{"a":"b"}}'), /unique id/);
  const dir = mkdtempSync(join(tmpdir(), "shapes-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "ideas.jsonl"), '{"id":1,"shape":{"a":"b"},"score":2}\n');
  const run = (...args) => spawnSync(process.execPath, ["skills/research-proof/scripts/shapes.mjs", ...args], { encoding: "utf8" });
  assert.equal(run(join(dir, "ideas.jsonl"), "--window", "5").status, 0);
  assert.equal(run(join(dir, "ideas.jsonl"), "--window", "0").status, 2);
  assert.equal(run().status, 2);
});
