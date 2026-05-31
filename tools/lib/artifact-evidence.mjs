import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { hasLoose } from "./text-matchers.mjs";
import { isInsideDirectory } from "./workspace.mjs";

export function parseCsv(text) {
  const [headerLine, ...lines] = String(text).trim().split(/\r?\n/);
  const headers = headerLine.split(",").map((item) => item.trim());
  return lines.filter(Boolean).map((line) => {
    const values = line.split(",").map((item) => item.trim());
    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
  });
}

export function readSkillFixture(root, relativeFile) {
  const fullPath = resolve(root, "skills", "research-proof", relativeFile);
  const fixtureRoot = resolve(root, "skills", "research-proof", "evals", "fixtures");
  if (!isInsideDirectory(fixtureRoot, fullPath)) throw new Error(`refusing fixture outside eval fixtures: ${relativeFile}`);
  return readFileSync(fullPath, "utf8");
}

export function jsonPathValue(object, path) {
  return String(path).split(".").reduce((current, key) => (current == null ? undefined : current[key]), object);
}

export function valueMatchesExpected(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

export function matchesStructuralArtifactExpectation(root, answer, artifactCheck) {
  const lowerAnswer = String(answer).toLowerCase();
  const fileText = readSkillFixture(root, artifactCheck.file);
  if (artifactCheck.type === "csv_id_resolution") {
    const rows = parseCsv(fileText);
    const ids = new Set(rows.map((row) => row[artifactCheck.id_column]));
    for (const id of artifactCheck.must_include_ids ?? []) {
      const answerIds = [id, id.replace(/^cell-/i, "")];
      if (!ids.has(id) || !answerIds.some((answerId) => hasLoose(answer, answerId))) return false;
    }
    for (const id of artifactCheck.must_not_include_ids ?? []) {
      const shortId = id.replace(/^cell-/i, "");
      if (ids.has(id) || !hasLoose(answer, id)) return false;
      const missingSignal = [`missing ${id}`, `${id} missing`, `${id} is missing`, `${id} not found`, `${id} is not found`, `reject ${id}`, `reject missing ${id}`, `missing ${shortId}`, `${shortId} missing`, `${shortId} is missing`].some((term) =>
        hasLoose(answer, term),
      );
      if (!missingSignal) return false;
    }
    for (const [column, expected] of Object.entries(artifactCheck.all_rows_match ?? {})) {
      if (!rows.length || rows.some((row) => row[column] !== expected)) return false;
      if (!hasLoose(answer, expected)) return false;
    }
    return true;
  }

  if (artifactCheck.type === "json_fields") {
    const object = JSON.parse(fileText);
    for (const field of artifactCheck.fields ?? []) {
      const actual = jsonPathValue(object, field.path);
      if ("expected" in field && !valueMatchesExpected(actual, field.expected)) return false;
      const rendered = actual === null ? "null" : typeof actual === "boolean" || typeof actual === "number" ? String(actual) : String(actual ?? "");
      const aliases = field.aliases ?? [field.path.split(".").at(-1)];
      const terms = [...aliases.flatMap((alias) => [`${alias}=${rendered}`, `${alias} ${rendered}`]), ...(field.answer_any ?? [])];
      const negativeExecutionEvidence =
        rendered === "false" &&
        aliases.some((alias) => /(build|integration|deployment|productionobservation).*executed/i.test(alias)) &&
        /\b(no|not|did not|without)\b.{0,40}\b(build|integration|deploy|deployment|production observation|production)\b/.test(lowerAnswer);
      if (!terms.some((term) => hasLoose(answer, term)) && !negativeExecutionEvidence) return false;
    }
    return true;
  }

  throw new Error(`unknown artifact structural expectation type: ${artifactCheck.type}`);
}
