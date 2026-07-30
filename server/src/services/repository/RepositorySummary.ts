/**
 * High-level understanding of a repository.
 *
 * This summary is designed for AI prompts,
 * not for storing every project detail.
 */
export interface RepositorySummary {
  /**
   * Project name.
   */
  projectName: string;

  /**
   * Total indexed files.
   */
  totalFiles: number;

  /**
   * Top-level folders.
   *
   * Example:
   * apps
   * packages
   * server
   */
  rootFolders: string[];

  /**
   * Programming languages.
   *
   * Example:
   * TypeScript
   * JavaScript
   * JSON
   */
  languages: string[];

  /**
   * Important folders.
   *
   * Example:
   * services
   * routes
   * context
   * retrieval
   */
  importantFolders: string[];

  /**
   * Human-readable repository summary
   * that can be injected directly into
   * LLM prompts.
   */
  overview: string;
}