import type { FileNode } from "@personal-ai/shared";

import type { RepositorySummary } from "./RepositorySummary";
import { FolderAnalyzer } from "./FolderAnalyzer";
import { ProjectStatisticsBuilder } from "./ProjectStatistics";

/**
 * Builds a high-level repository summary
 * suitable for LLM prompts.
 */
export class RepositorySummaryBuilder {
  private readonly folders =
    new FolderAnalyzer();

  private readonly statistics =
    new ProjectStatisticsBuilder();

  build(
    root: FileNode
  ): RepositorySummary {
    const stats =
      this.statistics.build(root);

    const rootFolders =
      this.folders.getRootFolders(root);

    const importantFolders =
      this.folders.getImportantFolders(root);

    return {
      projectName:
        root.name || "Unknown Project",

      totalFiles: stats.totalFiles,

      rootFolders,

      languages: stats.languages,

      importantFolders,

      overview:
        this.buildOverview(
          root.name || "Unknown Project",
          stats.totalFiles,
          stats.languages,
          rootFolders,
          importantFolders
        ),
    };
  }

  /**
   * Creates an AI-friendly repository summary.
   */
  private buildOverview(
    projectName: string,
    totalFiles: number,
    languages: string[],
    rootFolders: string[],
    importantFolders: string[]
  ): string {
    return [
      `Project: ${projectName}`,
      `Files: ${totalFiles}`,
      `Languages: ${
        languages.length > 0
          ? languages.join(", ")
          : "None detected"
      }`,
      `Root folders: ${
        rootFolders.length > 0
          ? rootFolders.join(", ")
          : "None"
      }`,
      `Important folders: ${
        importantFolders.length > 0
          ? importantFolders.join(", ")
          : "None"
      }`,
    ].join("\n");
  }
}