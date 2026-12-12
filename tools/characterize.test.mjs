import test from "node:test";
import assert from "node:assert/strict";
import { characterize } from "./characterize.mjs";

const pair = { task: "a", level: 8, baseline: [true,false], candidate: [false,true] };
const run = (...rows) => characterize({ k: 2, rows }).levels;
test("retries hide a first-attempt regression", () => {
  const [r] = run(pair);
  assert.equal(r.first.losses, 1);
  assert.equal(r.any.candidate, 1);
  assert.equal(r.all.candidate, 0);
});
test("net tie retains churn and levels stay separate", () => {
  const [lo,hi] = run(pair, {...pair, task:"b", baseline:[false,false], candidate:[true,true]},
    {...pair, level:2});
  assert.equal(lo.level, 2);
  assert.deepEqual(hi.first, {baseline:1,candidate:1,gains:1,losses:1});
  assert.equal(hi.all.gains, 1);
});
test("reject duplicate rows", () => assert.throws(() => run(pair,pair), /Duplicate/));
test("reject empty suite", () => assert.throws(() => run(), /nonempty/));
for (const candidate of [[true], [true,null], ["false",true], undefined])
  test("reject invalid candidate " + JSON.stringify(candidate), () =>
    assert.throws(() => run({...pair,candidate}), /boolean/));

const suite = { k: 2, rows: [pair] };
test("reject silently dropped task", () =>
  assert.throws(() => characterize(suite, [pair, {...pair,task:"b"}]), /Missing/));
test("reject substituted level", () =>
  assert.throws(() => characterize(suite, [{...pair,level:16}]), /Unexpected/));
test("reject duplicate plan", () =>
  assert.throws(() => characterize(suite, [pair,pair]), /Duplicate roster/));
test("distinguish checked and unchecked rosters", () => {
  assert.equal(characterize(suite,[pair]).rosterChecked,true);
  assert.equal(characterize(suite).rosterChecked,false);
});

const original = {...pair, variant:"original"};
const reordered = {...pair, variant:"reordered", baseline:[false,true]};
const variants = [original,reordered];
const plan = variants.map(({task,level,variant}) => ({task,level,variant}));
test("paired variants count once and require joint success at the same attempt", () => {
  const input = {k:2,rows:variants};
  const report = characterize(input,plan);
  assert.equal(report.variantRows,2);
  const [level] = report.levels;
  assert.equal(level.tasks,1);
  assert.deepEqual(level.any,{baseline:0,candidate:1,gains:1,losses:0});
  assert.equal(level.all.candidate,0);
  assert.deepEqual(characterize({...input,rows:[...variants].reverse()},plan),report);
  assert.deepEqual(original.baseline,[true,false]);
});
test("reject unplanned or incomplete variants", () => {
  assert.throws(() => characterize({k:2,rows:variants}), /independent roster/);
  assert.throws(() => characterize({k:2,rows:[original]},plan), /Missing/);
  assert.throws(() => characterize({k:2,rows:[original]},[original]), /at least two/);
  assert.throws(() => characterize({k:2,rows:[original,pair]},plan), /variant/);
  assert.throws(() => characterize({k:2,rows:[original,original]},plan), /Duplicate pair/);
});
test("a transformed failure is a loss despite a perfect original", () => {
  const rows = variants.map((row,i) => ({...row,baseline:[true],candidate:[i===0]}));
  assert.equal(characterize({k:1,rows},plan).levels[0].all.losses,1);
});
