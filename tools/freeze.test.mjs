import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { audit, check, lock } from "../skills/research-proof/scripts/freeze.mjs";

function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), "freeze-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "eval"));
  writeFileSync(join(dir, "eval", "score.py"), "threshold = 0.9\n");
  writeFileSync(join(dir, "eval", "held out.csv"), "id,label\n1,0\n");
  return dir;
}

test("an untouched lock passes", (t) => {
  const dir = workspace(t), out = join(dir, "lock.json");
  const { files, digest } = lock([join(dir, "eval")], out);
  assert.equal(files, 2);
  assert.equal(check(out, digest).ok, true);
});

test("edits, removals and new files all fail", (t) => {
  const dir = workspace(t), out = join(dir, "lock.json");
  lock([join(dir, "eval")], out);
  writeFileSync(join(dir, "eval", "score.py"), "threshold = 0.1\n");
  rmSync(join(dir, "eval", "held out.csv"));
  writeFileSync(join(dir, "eval", "answers.csv"), "leak\n");
  const result = check(out);
  assert.equal(result.ok, false);
  assert.deepEqual([result.changed, result.removed, result.added], [["eval/score.py"], ["eval/held out.csv"], ["eval/answers.csv"]]);
});

test("a deleted locked folder is reported, not thrown", (t) => {
  const dir = workspace(t), out = join(dir, "lock.json");
  lock([join(dir, "eval")], out);
  rmSync(join(dir, "eval"), { recursive: true });
  assert.equal(check(out).removed.length, 2);
});

test("relocking after an edit is caught only by the outside digest", (t) => {
  const dir = workspace(t), out = join(dir, "lock.json");
  const { digest } = lock([join(dir, "eval")], out);
  assert.throws(() => lock([join(dir, "eval")], out), /EEXIST/);
  writeFileSync(join(dir, "eval", "score.py"), "threshold = 0.1\n");
  rmSync(out);
  lock([join(dir, "eval")], out);
  assert.equal(check(out).ok, true);
  assert.equal(check(out, digest).ok, false);
});

test("a lock file inside the locked folder does not flag itself", (t) => {
  const dir = workspace(t), out = join(dir, "eval", "lock.json");
  lock([join(dir, "eval")], out);
  assert.equal(check(out).ok, true);
});

test("the audit exposes best-of-n reporting and missing attempts", () => {
  const log = ['{"id":1,"status":"fail","score":0.4}', '{"id":2,"status":"invalid"}', '{"id":3,"status":"pass","score":0.9,"reported":true}'].join("\n");
  const result = audit(log, 5);
  assert.equal(result.median, 0.65);
  assert.equal(result.highest, 0.9);
  assert.equal(result.flags.length, 3);
});

test("a fully reported log has no flags and bad logs throw", () => {
  assert.deepEqual(audit('{"id":1,"status":"pass","score":1,"reported":true,"log":"a.txt"}', 1).flags, []);
  assert.throws(() => audit('{"id":1,"status":"great"}', 1), /needs id and status/);
  assert.throws(() => audit('{"id":1,"status":"pass"}\n{"id":1,"status":"fail"}', 2), /unique/);
});

test("the command line returns useful exit codes", (t) => {
  const dir = workspace(t);
  const run = (...args) => spawnSync(process.execPath, [join(process.cwd(), "skills/research-proof/scripts/freeze.mjs"), ...args], { cwd: dir, encoding: "utf8" });
  const made = run("lock", "--out", "lock.json", "eval");
  assert.equal(made.status, 0, made.stderr);
  assert.equal(run("check", "lock.json", "--digest", JSON.parse(made.stdout).digest).status, 0);
  writeFileSync(join(dir, "eval", "score.py"), "x");
  assert.equal(run("check", "lock.json").status, 1);
  assert.equal(run("unlock").status, 2);
});
