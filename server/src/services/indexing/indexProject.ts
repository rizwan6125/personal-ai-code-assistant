import { stat } from "fs/promises";
import path from "path";

import { FileNode } from "../../types/FileNode";
import { FileType } from "../../types/FileType";
import { IndexedFile } from "../../types/IndexedFile";

import { ProjectIndex } from "./projectIndex";
import { projectIndex } from "./projectStore";

export async function indexProject(
  root: FileNode
): Promise<ProjectIndex> {
  // Clear previous project
  projectIndex.clear();

  // Populate the shared index
  await traverse(root, projectIndex);

  return projectIndex;
}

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
    };

    index.add(file);

    return;
  }

  for (const child of node.children ?? []) {
    await traverse(child, index);
  }
}