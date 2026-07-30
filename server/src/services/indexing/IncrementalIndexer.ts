import { promises as fs } from "fs";
import path from "path";

import { projectStore } from "./ProjectIndexStore";

/**
 * Handles future incremental repository indexing.
 *
 * Current version:
 * - Detects whether a file has changed.
 * - Provides the foundation for re-indexing.
 *
 * Future versions will:
 * - Refresh FileIndex
 * - Refresh symbols
 * - Refresh references
 * - Refresh embeddings
 */
export class IncrementalIndexer {
  /**
   * Returns true if the file has changed
   * since the last indexing operation.
   */
  async hasFileChanged(
    projectPath: string,
    filePath: string
  ): Promise<boolean> {
    const project =
      projectStore.getProject(projectPath);

    if (!project) {
      return true;
    }

    const indexedFile =
      project.fileIndex.get(filePath);

    if (!indexedFile) {
      return true;
    }

    const stats =
      await fs.stat(filePath);

    return (
      stats.mtimeMs !==
      indexedFile.lastModified
    );
  }

  /**
   * Placeholder for future implementation.
   *
   * Eventually this will:
   * - Remove old file metadata
   * - Parse updated file
   * - Update symbol index
   * - Update reference index
   * - Update embeddings
   */
  async reindexFile(
    projectPath: string,
    filePath: string
  ): Promise<void> {
    const changed =
      await this.hasFileChanged(
        projectPath,
        filePath
      );

    if (!changed) {
      return;
    }

    console.log(
      `Incremental indexing: ${path.basename(
        filePath
      )}`
    );

    // Implementation will be added
    // in the next phase.
  }
}

export const incrementalIndexer =
  new IncrementalIndexer();