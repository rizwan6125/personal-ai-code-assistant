import { promises as fs } from "fs";
import path from "path";

import { FileNode } from "../../types/FileNode";
import { FileType } from "../../types/FileType";

import { shouldIgnore } from "./ignore";

/**
 * Recursively scans a project directory and builds
 * a tree of FileNode objects.
 */
export async function scanDirectory(
  directoryPath: string,
  rootPath: string = directoryPath
): Promise<FileNode> {
  const rootNode: FileNode = {
    name: path.basename(directoryPath),
    path: directoryPath,

    // Always use forward slashes internally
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
    // Ignore unwanted files/folders
    if (shouldIgnore(entry.name)) {
      continue;
    }

    const fullPath = path.join(directoryPath, entry.name);

    /**
     * Directories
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
     * Files
     */
    if (entry.isFile()) {
      const fileNode: FileNode = {
        name: entry.name,
        path: fullPath,

        // Always use forward slashes internally
        relativePath: path
          .relative(rootPath, fullPath)
          .replace(/\\/g, "/"),

        type: FileType.FILE,
      };

      rootNode.children?.push(fileNode);
    }
  }

  /**
   * Sort nodes:
   * 1. Directories first
   * 2. Files second
   * 3. Alphabetically (case-insensitive)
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