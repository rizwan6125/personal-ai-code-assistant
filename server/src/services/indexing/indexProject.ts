import { stat } from "fs/promises";
import path from "path";

import { FileType } from "@personal-ai/shared";
import type { FileNode, IndexedFile } from "@personal-ai/shared";

import { FileIndex } from "./FileIndex";
import { projectStore } from "./ProjectIndexStore";

export async function buildFileIndex(
  root: FileNode
): Promise<FileIndex> {
  const index = projectStore.get();

  index.clear();

  await traverse(root, index);

  return index;
}

async function traverse(
  node: FileNode,
  index: FileIndex
): Promise<void> {
  if (node.type === FileType.FILE) {
    const stats = await stat(node.path);

    index.add({
      path: node.path,
      relativePath: node.relativePath,
      name: node.name,
      extension: path.extname(node.name).replace(".", ""),
      size: stats.size,
      lastModified: stats.mtimeMs,
    });

    return;
  }

  for (const child of node.children ?? []) {
    await traverse(child, index);
  }
}