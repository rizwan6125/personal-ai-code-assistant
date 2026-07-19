import type { IndexedFile } from "@personal-ai/shared";

export class ProjectIndex {
  /**
   * Primary index
   * Key: Absolute file path
   */
  private readonly filesByPath = new Map<string, IndexedFile>();

  /**
   * Secondary index
   * Key: File name
   */
  private readonly filesByName = new Map<string, IndexedFile[]>();

  /**
   * Secondary index
   * Key: File extension
   */
  private readonly filesByExtension = new Map<string, IndexedFile[]>();

  /**
   * Add a file to all indexes.
   */
  add(file: IndexedFile): void {
    // Primary index
    this.filesByPath.set(file.path, file);

    // Name index
    const filesWithSameName =
      this.filesByName.get(file.name) ?? [];

    filesWithSameName.push(file);

    this.filesByName.set(file.name, filesWithSameName);

    // Extension index
    const filesWithSameExtension =
      this.filesByExtension.get(file.extension) ?? [];

    filesWithSameExtension.push(file);

    this.filesByExtension.set(
      file.extension,
      filesWithSameExtension
    );
  }

  /**
   * Get a file by its absolute path.
   */
  get(path: string): IndexedFile | undefined {
    return this.filesByPath.get(path);
  }

  /**
   * Check whether a file exists.
   */
  has(path: string): boolean {
    return this.filesByPath.has(path);
  }

  /**
   * Get all indexed files.
   */
  getAll(): IndexedFile[] {
    return Array.from(this.filesByPath.values());
  }

  /**
   * Get all files with the same name.
   */
  getByName(name: string): IndexedFile[] {
    return this.filesByName.get(name) ?? [];
  }

  /**
   * Get all files with the same extension.
   */
  getByExtension(extension: string): IndexedFile[] {
    return this.filesByExtension.get(extension) ?? [];
  }

  /**
   * Number of indexed files.
   */
  size(): number {
    return this.filesByPath.size;
  }

  /**
   * Clear every index.
   */
  clear(): void {
    this.filesByPath.clear();
    this.filesByName.clear();
    this.filesByExtension.clear();
  }
}