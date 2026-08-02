import type { FileNode } from "@personal-ai/shared";

type Listener = (
  tree: FileNode | null
) => void;

/**
 * Central workspace tree.
 *
 * Future responsibilities:
 *
 * - Insert file
 * - Delete file
 * - Rename file
 * - Move file
 * - Multi-root workspaces
 * */
class WorkspaceTreeService {
  private tree: FileNode | null = null;

  private readonly listeners =
    new Set<Listener>();

  /**
   * Current tree.
   */
  getTree() {
    return this.tree;
  }

  /**
   * Replace entire tree.
   */
  setTree(
    tree: FileNode | null
  ) {
    this.tree = tree;

    this.notify();
  }

  /**
   * Subscribe to changes.
   */
  subscribe(
    listener: Listener
  ) {
    this.listeners.add(listener);

    // Immediately provide current state
    listener(this.tree);

    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Notify listeners.
   */
  private notify() {
    for (const listener of this.listeners) {
      listener(this.tree);
    }
  }
}

export const workspaceTreeService =
  new WorkspaceTreeService();