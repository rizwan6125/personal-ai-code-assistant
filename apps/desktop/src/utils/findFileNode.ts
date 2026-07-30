import type { FileNode } from "@personal-ai/shared";

export function findFileNode(
  node: FileNode,
  relativePath: string
): FileNode | undefined {
  if (node.relativePath === relativePath) {
    return node;
  }

  for (const child of node.children ?? []) {
    const result = findFileNode(
      child,
      relativePath
    );

    if (result) {
      return result;
    }
  }

  return undefined;
}