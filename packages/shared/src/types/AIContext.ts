import { ContextFile } from "./ContextFile";

export interface AIContext {
  /**
   * Project name.
   */
  projectName: string;

  /**
   * Project root directory.
   */
  projectPath: string;

  /**
   * Context generation timestamp.
   */
  generatedAt: string;

  /**
   * Number of processed files.
   */
  totalFiles: number;

  /**
   * Total project size in bytes.
   */
  totalSize: number;

  repositorySummary: string;

  /**
   * Files included in the AI context.
   */
  files: ContextFile[];
}