import type { AIContext } from "@personal-ai/shared";

import { projectStore, type FileIndex } from "../indexing";
import { buildProjectContext } from "./buildProjectContext";

export class ContextService {
  /**
   * Returns the FileIndex for a project.
   */
  getFileIndex(
    projectPath?: string
  ): FileIndex | undefined {
    if (!projectPath) {
      return undefined;
    }

    return projectStore.get(projectPath);
  }

  /**
   * Builds a complete AI context.
   *
   * Throws if the project has not been indexed.
   */
  async build(
    projectPath?: string
  ): Promise<AIContext> {
    const context =
      await this.buildRepositorySummary(
        projectPath
      );

    if (!context) {
      throw new Error(
        `Unable to build context for project: ${projectPath}`
      );
    }

    return context;
  }

  /**
   * Builds repository context.
   *
   * Returns undefined when the project
   * has not yet been indexed.
   */
  async buildRepositorySummary(
    projectPath?: string
  ): Promise<AIContext | undefined> {
    if (!projectPath) {
      return undefined;
    }

    const fileIndex =
      projectStore.get(projectPath);

    if (!fileIndex) {
      return undefined;
    }

    return buildProjectContext(
      projectPath,
      fileIndex
    );
  }
}

/**
 * Shared singleton.
 */
export const contextService =
  new ContextService();