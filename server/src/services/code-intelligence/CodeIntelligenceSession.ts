import ts from "typescript";

import type { FileNode } from "@personal-ai/shared";

import type { FileIndex } from "../indexing/FileIndex";
import type { RepositorySummary } from "../repository/RepositorySummary";

/**
 * Represents a complete semantic
 * view of an indexed project.
 *
 * Every semantic service should
 * depend on this object rather
 * than querying ProjectStore
 * directly.
 */
export interface CodeIntelligenceSession {
  /**
   * Project file index.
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
   * Cached TypeChecker.
   */
  typeChecker: ts.TypeChecker;

  /**
   * Cached TypeScript Language Service.
   *
   * Provides editor-grade semantic
   * operations such as:
   *
   * - Rename Symbol
   * - Find References
   * - Code Actions
   * - Organize Imports
   * - Diagnostics
   * - Signature Help
   * - Hover Information
   */
  languageService: ts.LanguageService;
}