import path from "path";

import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

/**
 * Analyzes a project tree and extracts
 * useful folder information.
 */
export class FolderAnalyzer {
  /**
   * Returns every top-level directory.
   */
  getRootFolders(
    root: FileNode
  ): string[] {
    return (root.children ?? [])
      .filter(
        (child) =>
          child.type ===
          FileType.DIRECTORY
      )
      .map((child) => child.name)
      .sort();
  }

  /**
   * Returns directories that contain
   * source code.
   */
  getImportantFolders(
    root: FileNode
  ): string[] {
    const folders =
      new Set<string>();

    this.walk(root, folders);

    return [...folders].sort();
  }

  /**
   * Recursive traversal.
   */
  private walk(
    node: FileNode,
    folders: Set<string>
  ): void {
    if (node.type === FileType.FILE) {
      const parent =
        path.basename(
          path.dirname(node.path)
        );

      folders.add(parent);

      return;
    }

    for (const child of node.children ?? []) {
      this.walk(child, folders);
    }
  }
}