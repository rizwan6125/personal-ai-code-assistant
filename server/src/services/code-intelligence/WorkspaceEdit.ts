/**
 * A single text edit within a file.
 */
export interface TextEdit {
  /**
   * Zero-based start offset.
   */
  start: number;

  /**
   * Number of characters to replace.
   */
  length: number;

  /**
   * Replacement text.
   */
  newText: string;
}

/**
 * All edits for one file.
 */
export interface FileEdit {
  /**
   * Absolute file path.
   */
  fileName: string;

  /**
   * Text edits for the file.
   */
  edits: TextEdit[];
}

/**
 * Represents a workspace-wide edit.
 *
 * One operation may modify
 * multiple files.
 */
export interface WorkspaceEdit {
  /**
   * Files affected by the operation.
   */
  files: FileEdit[];
}