import type { FileNode } from "./FileNode";

export type WorkspaceEventType =
  | "created"
  | "changed"
  | "deleted"
  | "renamed";

export interface WorkspaceEvent {
  /**
   * Type of filesystem event.
   */
  type: WorkspaceEventType;

  /**
   * Absolute path.
   *
   * Used mainly for deleted events.
   */
  path: string;

  /**
   * Previous path for rename.
   */
  oldPath?: string;

  /**
   * Complete node.
   *
   * Present for:
   * - created
   * - renamed
   */
  node?: FileNode;
}