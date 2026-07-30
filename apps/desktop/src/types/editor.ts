import type { FileNode } from "@personal-ai/shared";

/**
 * Represents an open editor tab.
 */
export interface EditorTab {
  /**
   * File metadata.
   */
  file: FileNode;

  /**
   * Current editor content.
   */
  content: string;

  /**
   * Indicates whether the content has been
   * modified since the last successful save.
   */
  dirty: boolean;
}