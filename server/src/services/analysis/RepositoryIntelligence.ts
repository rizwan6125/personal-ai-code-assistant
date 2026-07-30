import path from "path";

import { circularDependencyAnalyzer } from "./CircularDependencyAnalyzer";
import { dependencyGraph } from "./DependencyGraph";
import { impactAnalyzer } from "./ImpactAnalyzer";

export interface RepositoryOverview {
  totalFiles: number;
  totalDependencies: number;
  circularDependencies: number;
}

export interface FileInsights {
  file: string;
  dependencies: string[];
  dependents: string[];
  impact: ReturnType<
    typeof impactAnalyzer.analyze
  >;
}

/**
 * Information about a repository folder.
 */
export interface FolderInfo {
  path: string;
  fileCount: number;
}

/**
 * High-level repository structure.
 */
export interface RepositoryStructure {
  folders: FolderInfo[];
}

export class RepositoryIntelligence {
  /**
   * Overall repository statistics.
   */
  getOverview(): RepositoryOverview {
    const summary =
      dependencyGraph.getSummary();

    const cycles =
      circularDependencyAnalyzer.findCycles();

    return {
      totalFiles: summary.files,
      totalDependencies:
        summary.dependencies,
      circularDependencies:
        cycles.length,
    };
  }

  /**
   * Returns intelligence for a file.
   */
  getFileInsights(
    file: string
  ): FileInsights {
    return {
      file,
      dependencies:
        dependencyGraph.getDependencies(
          file
        ),
      dependents:
        dependencyGraph.getDependents(
          file
        ),
      impact:
        impactAnalyzer.analyze(
          file
        ),
    };
  }

  /**
   * Returns every file that has no dependencies.
   */
  getRootFiles(): string[] {
    return dependencyGraph
      .getFiles()
      .filter(
        file =>
          dependencyGraph.getDependencies(
            file
          ).length === 0
      );
  }

  /**
   * Returns every leaf file.
   */
  getLeafFiles(): string[] {
    return dependencyGraph
      .getFiles()
      .filter(
        file =>
          dependencyGraph.getDependents(
            file
          ).length === 0
      );
  }

  /**
   * Search files by filename.
   */
  searchFiles(
    query: string
  ): string[] {
    const normalized =
      query.toLowerCase();

    return dependencyGraph
      .getFiles()
      .filter(file =>
        path
          .basename(file)
          .toLowerCase()
          .includes(normalized)
      );
  }

  /**
   * Returns the repository folder structure.
   */
  getStructure(): RepositoryStructure {
    const folders =
      new Map<string, number>();

    for (const file of dependencyGraph.getFiles()) {
      const folder =
        path.dirname(file);

      folders.set(
        folder,
        (folders.get(folder) ?? 0) + 1
      );
    }

    return {
      folders: Array.from(
        folders.entries()
      )
        .map(([path, fileCount]) => ({
          path,
          fileCount,
        }))
        .sort(
          (a, b) =>
            b.fileCount - a.fileCount
        ),
    };
  }
}

export const repositoryIntelligence =
  new RepositoryIntelligence();