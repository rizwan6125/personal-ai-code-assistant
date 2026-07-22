import { FileIndex } from "./FileIndex";

/**
 * Stores file indexes for multiple projects.
 */
class ProjectIndexStore {
  /**
   * Project path -> FileIndex
   */
  private readonly indexes = new Map<
    string,
    FileIndex
  >();

  /**
   * Returns the FileIndex for a project.
   */
  get(projectPath: string): FileIndex | undefined {
    return this.indexes.get(projectPath);
  }

  /**
   * Replace the index for a project.
   */
  replace(
    projectPath: string,
    index: FileIndex
  ): void {
    this.indexes.set(projectPath, index);
  }

  /**
   * Clears a single project.
   */
  clear(projectPath: string): void {
    this.indexes.delete(projectPath);
  }

  /**
   * Clears every indexed project.
   */
  clearAll(): void {
    this.indexes.clear();
  }

  /**
   * Returns all indexed projects.
   */
  getProjects(): string[] {
    return [...this.indexes.keys()];
  }

  /**
   * Check whether a project has already been indexed.
   */
  has(projectPath: string): boolean {
    return this.indexes.has(projectPath);
  }
}

export const projectStore =
  new ProjectIndexStore();