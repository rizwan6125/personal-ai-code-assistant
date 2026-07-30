import type { FileNode } from "@personal-ai/shared";
import ts from "typescript";

import type { SymbolGraph } from "../analysis/SymbolGraph";
import type { RepositorySummary } from "../repository/RepositorySummary";

import { FileIndex } from "./FileIndex";

const STORE_ID = Math.random().toString(36).slice(2);

console.log("ProjectStore ID:", STORE_ID);
console.log("Store ID:", STORE_ID);
/**
 * Cached data for an indexed project.
 */
export interface ProjectIndex {
  /**
   * Workspace index.
   */
  fileIndex: FileIndex;

  /**
   * Project tree.
   */
  projectTree: FileNode;

  /**
   * Repository summary.
   */
  repositorySummary: RepositorySummary;

  /**
   * Cached TypeScript Program.
   */
  program: ts.Program;

  /**
   * Cached TypeScript Language Service.
   */
  languageService: ts.LanguageService;

  /**
   * Repository symbol graph.
   */
  symbolGraph: SymbolGraph;

  /**
   * Timestamp of the most recent indexing operation.
   */
  indexedAt: number;

  /**
   * Incrementing cache version.
   * Useful for future incremental indexing.
   */
  version: number;
}

/**
 * Stores indexed data for multiple projects.
 */
class ProjectIndexStore {
  /**
   * Project path -> ProjectIndex
   */
  private readonly indexes = new Map<string, ProjectIndex>();

  /**
   * Projects currently being indexed.
   */
  private readonly indexingProjects = new Set<string>();

  /**
   * Returns the FileIndex.
   * (Backward compatible)
   */
  get(projectPath: string): FileIndex | undefined {
    return this.indexes.get(projectPath)?.fileIndex;
  }

  /**
   * Returns the complete cached project.
   */
  getProject(projectPath: string): ProjectIndex | undefined {
    console.log("\n=== GET PROJECT ===");
    console.log("Store instance:", this);
    console.log("Requested:", JSON.stringify(projectPath));
    console.log("Available:", this.getProjects());

    return this.indexes.get(projectPath);
  }

  /**
   * Replace the cached project.
   */
  replace(
    projectPath: string,
    project: ProjectIndex
  ): void {
    console.log("\n=== REPLACE ===");
    console.log("Store instance:", this);
    console.log("Key:", JSON.stringify(projectPath));

    this.indexes.set(projectPath, project);

    console.log("Projects:", this.getProjects());
  }

  /**
   * Marks a project as currently indexing.
   */
  beginIndexing(projectPath: string): void {
    this.indexingProjects.add(projectPath);
  }

  /**
   * Marks indexing as complete.
   */
  finishIndexing(projectPath: string): void {
    this.indexingProjects.delete(projectPath);
  }

  /**
   * Returns true if indexing is in progress.
   */
  isIndexing(projectPath: string): boolean {
    return this.indexingProjects.has(projectPath);
  }

  /**
   * Clears a single project.
   */
  clear(projectPath: string): void {
    this.indexes.delete(projectPath);
    this.indexingProjects.delete(projectPath);
  }

  /**
   * Clears every indexed project.
   */
  clearAll(): void {
    this.indexes.clear();
    this.indexingProjects.clear();
  }

  /**
   * Returns all indexed project paths.
   */
  getProjects(): string[] {
    return [...this.indexes.keys()];
  }

  /**
   * Check whether a project
   * has already been indexed.
   */
  has(projectPath: string): boolean {
    return this.indexes.has(projectPath);
  }
}

export const projectStore = new ProjectIndexStore();