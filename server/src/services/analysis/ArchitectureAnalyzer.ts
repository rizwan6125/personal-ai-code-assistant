import path from "path";

import { repositoryIntelligence } from "./RepositoryIntelligence";

export interface ArchitectureReport {
  overview: string;
  rootFiles: string[];
  leafFiles: string[];
  recommendations: string[];
}

export class ArchitectureAnalyzer {
  /**
   * Build a high-level architecture report.
   */
  analyze(): ArchitectureReport {
    const overview =
      repositoryIntelligence.getOverview();

    const rootFiles =
      repositoryIntelligence.getRootFiles();

    const leafFiles =
      repositoryIntelligence.getLeafFiles();

    const recommendations: string[] = [];

    if (
      overview.circularDependencies > 0
    ) {
      recommendations.push(
        "Resolve circular dependencies to improve maintainability."
      );
    }

    if (
      rootFiles.length === 0
    ) {
      recommendations.push(
        "No root modules detected."
      );
    }

    if (
      leafFiles.length === 0
    ) {
      recommendations.push(
        "No leaf modules detected."
      );
    }

    if (
      recommendations.length === 0
    ) {
      recommendations.push(
        "Architecture appears healthy."
      );
    }

    return {
      overview:
        `Repository contains ${overview.totalFiles} files and ${overview.totalDependencies} dependency relationships.`,
      rootFiles,
      leafFiles,
      recommendations,
    };
  }

  /**
   * Produce a human-readable summary.
   */
 /**
 * Produce a human-readable summary.
 */
summarize(): string {
  const report =
    this.analyze();

  const structure =
    repositoryIntelligence.getStructure();

  const largestFolders =
    structure.folders
      .slice(0, 5)
      .map(
        folder =>
          `• ${folder.path} (${folder.fileCount} files)`
      );

  return [
    "Repository Architecture",
    "=======================",
    "",
    report.overview,
    "",
    "Repository Structure:",
    ...largestFolders,
    "",
    `Root Files: ${report.rootFiles.length}`,
    `Leaf Files: ${report.leafFiles.length}`,
    "",
    "Recommendations:",
    ...report.recommendations.map(
      recommendation => `• ${recommendation}`
    ),
  ].join("\n");
}

  /**
   * Returns only the filenames.
   */
  getRootFileNames(): string[] {
    return repositoryIntelligence
      .getRootFiles()
      .map(file =>
        path.basename(file)
      );
  }

  /**
   * Returns only the filenames.
   */
  getLeafFileNames(): string[] {
    return repositoryIntelligence
      .getLeafFiles()
      .map(file =>
        path.basename(file)
      );
  }
}

export const architectureAnalyzer =
  new ArchitectureAnalyzer();