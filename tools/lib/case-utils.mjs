export function parseExpectedIds(value) {
  const rawItems = String(value ?? "")
    .split(",")
    .map((item) => item.trim());
  if (!rawItems.length || rawItems.some((item) => item === "")) {
    throw new Error("--expected-ids must be a comma-separated list of integer eval ids");
  }

  const ids = rawItems.map((item) => {
    if (!/^\d+$/.test(item)) throw new Error(`invalid expected eval id: ${item}`);
    return Number(item);
  });
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`duplicate expected eval id: ${id}`);
    seen.add(id);
  }
  return ids;
}

export function slug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function normalizeEvalId(value) {
  if (Number.isInteger(value)) return value;
  const match = String(value).match(/\d+/);
  if (!match) throw new Error(`invalid eval id: ${value}`);
  return Number(match[0]);
}

export function sentenceList(items) {
  if (!items.length) return "none";
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
}
