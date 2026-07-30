import type { EmbeddingChunk } from "@personal-ai/shared";

/**
 * Stores embedded code chunks.
 */
export class VectorIndex {
  /**
   * Primary chunk index.
   *
   * Key:
   * Chunk ID
   */
  private readonly chunks =
    new Map<string, EmbeddingChunk>();

  /**
   * Secondary file index.
   *
   * Key:
   * File path
   *
   * Value:
   * Chunk IDs
   */
  private readonly chunksByFile =
    new Map<string, Set<string>>();

  /**
   * Add an embedding chunk.
   */
  add(chunk: EmbeddingChunk): void {
    this.chunks.set(chunk.id, chunk);

    let ids =
      this.chunksByFile.get(chunk.filePath);

    if (!ids) {
      ids = new Set<string>();

      this.chunksByFile.set(
        chunk.filePath,
        ids
      );
    }

    ids.add(chunk.id);
  }

  /**
   * Add multiple embedding chunks.
   */
  addMany(
    chunks: EmbeddingChunk[]
  ): void {
    for (const chunk of chunks) {
      this.add(chunk);
    }
  }

  /**
   * Remove a chunk.
   */
  remove(id: string): void {
    const chunk =
      this.chunks.get(id);

    if (!chunk) {
      return;
    }

    this.chunks.delete(id);

    const ids =
      this.chunksByFile.get(
        chunk.filePath
      );

    if (!ids) {
      return;
    }

    ids.delete(id);

    if (ids.size === 0) {
      this.chunksByFile.delete(
        chunk.filePath
      );
    }
  }

  /**
   * Remove every chunk belonging to one file.
   */
  removeFile(
    filePath: string
  ): void {
    const ids =
      this.chunksByFile.get(filePath);

    if (!ids) {
      return;
    }

    for (const id of ids) {
      this.chunks.delete(id);
    }

    this.chunksByFile.delete(filePath);
  }

  /**
   * Replace all chunks for a file.
   */
  replaceFile(
    filePath: string,
    chunks: EmbeddingChunk[]
  ): void {
    this.removeFile(filePath);
    this.addMany(chunks);
  }

  /**
   * Get a chunk by ID.
   */
  get(
    id: string
  ): EmbeddingChunk | undefined {
    return this.chunks.get(id);
  }

  /**
   * Get all stored chunks.
   */
  getAll(): EmbeddingChunk[] {
    return [...this.chunks.values()];
  }

  /**
   * Check whether a chunk exists.
   */
  has(id: string): boolean {
    return this.chunks.has(id);
  }

  /**
   * Number of indexed chunks.
   */
  size(): number {
    return this.chunks.size;
  }

  /**
   * Remove every chunk.
   */
  clear(): void {
    this.chunks.clear();
    this.chunksByFile.clear();
  }
}