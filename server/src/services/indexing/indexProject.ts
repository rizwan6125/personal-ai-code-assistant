import { stat } from "fs/promises";
import path from "path";

import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

import { FileIndex } from "./FileIndex";

/**
 * Builds a fresh file index for a project.
 *
 * This function is intentionally pure.
 * It does NOT interact with ProjectIndexStore.
 */
export async function buildFileIndex(
  root: FileNode
): Promise<FileIndex> {
  const index = new FileIndex();

  await traverse(root, index);

  return index;
}

/**
 * Recursively indexes every file.
 */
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
      extension: path
        .extname(node.name)
        .replace(".", ""),
      size: stats.size,
      lastModified: stats.mtimeMs,
    });

    return;
  }

  for (const child of node.children ?? []) {
    await traverse(child, index);
  }
}