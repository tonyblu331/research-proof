import { basename, isAbsolute, relative, resolve } from "node:path";

export function isInsideDirectory(parent, child) {
  const rel = relative(parent, child);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
}

export function safeIterationDir(root, args) {
  const repoRoot = resolve(root);
  const workspaceDir = resolve(repoRoot, args.workspace);
  if (!isInsideDirectory(repoRoot, workspaceDir)) {
    throw new Error(`refusing workspace outside repository: ${workspaceDir}`);
  }
  if (!basename(workspaceDir).endsWith("-workspace")) {
    throw new Error(`refusing workspace that is not a dedicated *-workspace directory: ${workspaceDir}`);
  }

  const iterationDir = resolve(workspaceDir, args.iteration);
  if (!isInsideDirectory(workspaceDir, iterationDir)) {
    throw new Error(`refusing iteration outside workspace: ${iterationDir}`);
  }
  return iterationDir;
}
