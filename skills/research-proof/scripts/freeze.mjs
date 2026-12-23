#!/usr/bin/env node
// Lock evaluator files before a run, check them after, and audit the attempt log.
//   node freeze.mjs lock --out lock.json <file or folder>...
//   node freeze.mjs check lock.json [--digest <sha256 printed by lock>]
//   node freeze.mjs audit attempts.jsonl --planned <n>
// Keep the digest somewhere the worker cannot write. A worker that can edit both
// the files and the lock can simply lock again.
import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const sha = (data) => createHash("sha256").update(data).digest("hex");
const slash = (path) => path.replaceAll("\\", "/");

function walk(path) {
  const info = lstatSync(path);
  if (info.isSymbolicLink()) throw new Error(`symbolic links cannot be locked: ${path}`);
  if (!info.isDirectory()) return [path];
  return readdirSync(path).sort().flatMap((name) => walk(join(path, name)));
}

function snapshot(targets, base, skip) {
  const files = {};
  for (const target of targets)
    for (const file of walk(resolve(base, target)))
      if (file !== skip) files[slash(relative(base, file))] = sha(readFileSync(file));
  return files;
}

export function lock(targets, out) {
  if (!targets.length) throw new Error("name at least one file or folder to lock");
  const path = resolve(out);
  const base = dirname(path);
  const roots = targets.map((target) => slash(relative(base, resolve(target))) || ".");
  const files = snapshot(roots, base, path);
  if (!Object.keys(files).length) throw new Error("nothing to lock: no files found");
  const text = `${JSON.stringify({ version: 1, roots, files }, null, 2)}\n`;
  writeFileSync(path, text, { flag: "wx" });
  return { files: Object.keys(files).length, digest: sha(text) };
}

export function check(lockPath, digest) {
  const path = resolve(lockPath);
  const text = readFileSync(path, "utf8");
  const saved = JSON.parse(text);
  const base = dirname(path);
  const present = saved.roots.filter((root) => {
    try { lstatSync(resolve(base, root)); return true; } catch { return false; }
  });
  const now = snapshot(present, base, path);
  const changed = Object.keys(saved.files).filter((file) => now[file] && now[file] !== saved.files[file]);
  const removed = Object.keys(saved.files).filter((file) => !now[file]);
  const added = Object.keys(now).filter((file) => !saved.files[file]);
  const lockIntact = digest ? sha(text) === digest : null;
  return { ok: !changed.length && !removed.length && !added.length && lockIntact !== false, lockIntact, changed, removed, added };
}

const statuses = ["pass", "fail", "invalid", "abandoned"];

export function audit(text, planned) {
  if (!Number.isInteger(planned) || planned < 1) throw new Error("--planned must be a positive integer");
  const rows = text.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => {
    const row = JSON.parse(line);
    if (row.id === undefined || !statuses.includes(row.status)) throw new Error(`line ${index + 1}: needs id and status (${statuses.join(", ")})`);
    if (row.score !== undefined && !Number.isFinite(row.score)) throw new Error(`line ${index + 1}: score must be a number`);
    return row;
  });
  if (new Set(rows.map((row) => String(row.id))).size !== rows.length) throw new Error("attempt ids must be unique");
  const scores = rows.filter((row) => row.score !== undefined).map((row) => row.score).sort((a, b) => a - b);
  const middle = Math.floor(scores.length / 2);
  const median = scores.length ? (scores.length % 2 ? scores[middle] : (scores[middle - 1] + scores[middle]) / 2) : null;
  const reported = rows.filter((row) => row.reported);
  const flags = [];
  if (rows.length < planned) flags.push(`${planned - rows.length} planned attempts are missing from the log`);
  if (rows.length > planned) flags.push(`${rows.length - planned} attempts were not in the plan`);
  if (!reported.length) flags.push("no attempt is marked as reported");
  if (reported.length && reported.length < rows.length) flags.push(`${reported.length} of ${rows.length} attempts reported: state the selection rule`);
  for (const row of reported) {
    if (row.status === "invalid" || row.status === "abandoned") flags.push(`reported attempt ${row.id} is ${row.status}`);
    if (row.score === undefined) flags.push(`reported attempt ${row.id} has no score`);
    if (!row.log) flags.push(`reported attempt ${row.id} has no raw log path`);
  }
  return {
    planned,
    logged: rows.length,
    ...Object.fromEntries(statuses.map((status) => [status, rows.filter((row) => row.status === status).length])),
    reported: reported.map((row) => row.id),
    lowest: scores[0] ?? null,
    median,
    highest: scores.at(-1) ?? null,
    flags,
  };
}

function main([command, ...rest]) {
  const take = (flag) => {
    const index = rest.indexOf(flag);
    if (index === -1) return undefined;
    const [, value] = rest.splice(index, 2);
    if (value === undefined) throw new Error(`${flag} needs a value`);
    return value;
  };
  let result;
  if (command === "lock") {
    const out = take("--out");
    if (!out) throw new Error("lock needs --out <file>");
    result = lock(rest, out);
  } else if (command === "check") {
    const digest = take("--digest");
    result = check(rest[0], digest);
    if (!result.ok) process.exitCode = 1;
  } else if (command === "audit") {
    const planned = Number(take("--planned"));
    result = audit(readFileSync(rest[0], "utf8"), planned);
    if (result.flags.length) process.exitCode = 1;
  } else throw new Error("use lock, check or audit");
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 2; }
}
