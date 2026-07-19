import { stat } from "fs/promises";
import path from "path";

import { FileType } from "@personal-ai/shared";
import type {
  FileNode,
  IndexedFile,
} from "@personal-ai/shared";

import { ProjectIndex } from "./ProjectIndex";
import { projectIndex } from "./projectStore";

/**
 * Builds the project index from the scanned file tree.
 */
export async function indexProject(
  root: FileNode
): Promise<ProjectIndex> {
  // Clear any previously indexed project
  projectIndex.clear();

  // Populate the shared project index
  await traverse(root, projectIndex);

  return projectIndex;
}

/**
 * Recursively traverses the project tree and indexes all files.
 */
async function traverse(
  node: FileNode,
  index: ProjectIndex
): Promise<void> {
  if (node.type === FileType.FILE) {
    const stats = await stat(node.path);

    const file: IndexedFile = {
      path: node.path,
      relativePath: node.relativePath,
      name: node.name,
      extension: path.extname(node.name).replace(".", ""),
      size: stats.size,
      lastModified: stats.mtimeMs,
    };

    index.add(file);
    return;
  }

  for (const child of node.children ?? []) {
    await traverse(child, index);
  }
}