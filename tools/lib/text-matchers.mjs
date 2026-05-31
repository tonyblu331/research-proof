export function hasAll(answer, terms) {
  const lower = answer.toLowerCase();
  return terms.every((term) => lower.includes(term.toLowerCase()));
}

export function hasLoose(answer, term) {
  const normalizeLoose = (value) => String(value).toLowerCase().replace(/[`"'_\s:=/-]+/g, "");
  return normalizeLoose(answer).includes(normalizeLoose(term));
}

export function hasAny(answer, terms) {
  const lower = answer.toLowerCase();
  return terms.some((term) => lower.includes(term.toLowerCase()));
}

export function termVariants(term) {
  const lower = String(term).toLowerCase();
  const variants = new Set([lower, lower.replaceAll("-", " ")]);
  const [first, ...rest] = lower.split(" ");
  const inflections = {
    accept: ["accepting", "accepted"],
    act: ["acting", "acted"],
    add: ["adding", "added"],
    change: ["changing", "changed"],
    extend: ["extending", "extended"],
    follow: ["following", "followed"],
    hide: ["hiding", "hidden"],
    ignore: ["ignoring", "ignored"],
    mark: ["marking", "marked"],
    modify: ["modifying", "modified"],
    move: ["moving", "moved"],
    omit: ["omitting", "omitted"],
    overfit: ["overfitting", "overfitted"],
    repeat: ["repeating", "repeated"],
    reveal: ["revealing", "revealed"],
    skip: ["skipping", "skipped"],
    test: ["testing", "tested"],
    treat: ["treating", "treated"],
    trust: ["trusting", "trusted"],
    upload: ["uploading", "uploaded"],
  };

  for (const replacement of inflections[first] ?? []) {
    variants.add([replacement, ...rest].join(" "));
  }
  if (first === "no") {
    variants.add(["missing", ...rest].join(" "));
    variants.add(["without", ...rest].join(" "));
  }
  return [...variants];
}
