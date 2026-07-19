import { promises as fs } from "fs";
import path from "path";

import { FileType } from "@personal-ai/shared";
import type { FileNode } from "@personal-ai/shared";

import { shouldIgnore } from "./ignore";

/**
 * Recursively scans a directory and builds a file tree.
 */
export async function scanDirectory(
  directoryPath: string,
  rootPath: string = directoryPath
): Promise<FileNode> {
  const rootNode: FileNode = {
    name: path.basename(directoryPath),
    path: directoryPath,

    // Normalize to forward slashes for cross-platform consistency
    relativePath: (
      path.relative(rootPath, directoryPath) || "."
    ).replace(/\\/g, "/"),

    type: FileType.DIRECTORY,
    children: [],
  };

  const entries = await fs.readdir(directoryPath, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    // Ignore unwanted folders/files
    if (shouldIgnore(entry.name)) {
      continue;
    }

    const fullPath = path.join(directoryPath, entry.name);

    /**
     * Handle directories recursively.
     */
    if (entry.isDirectory()) {
      const childNode = await scanDirectory(
        fullPath,
        rootPath
      );

      rootNode.children?.push(childNode);
      continue;
    }

    /**
     * Handle files.
     */
    if (entry.isFile()) {
      const fileNode: FileNode = {
        name: entry.name,
        path: fullPath,

        // Normalize to forward slashes
        relativePath: path
          .relative(rootPath, fullPath)
          .replace(/\\/g, "/"),

        type: FileType.FILE,
      };

      rootNode.children?.push(fileNode);
    }
  }

  /**
   * Sort:
   * 1. Directories first
   * 2. Files second
   * 3. Alphabetically
   */
  rootNode.children?.sort((a, b) => {
    if (a.type !== b.type) {
      return a.type === FileType.DIRECTORY ? -1 : 1;
    }

    return a.name.localeCompare(
      b.name,
      undefined,
      {
        sensitivity: "base",
      }
    );
  });

  return rootNode;
}