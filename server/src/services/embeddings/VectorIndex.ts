import type { EmbeddingChunk } from "@personal-ai/shared";

/**
 * Stores embedded code chunks.
 */
export class VectorIndex {
  /**
   * Primary index.
   *
   * Key:
   * Chunk ID
   */
  private readonly chunks = new Map<string, EmbeddingChunk>();

  /**
   * Add an embedding chunk.
   */
  add(chunk: EmbeddingChunk): void {
    this.chunks.set(chunk.id, chunk);
  }

  /**
   * Add multiple embedding chunks.
   */
  addMany(chunks: EmbeddingChunk[]): void {
    for (const chunk of chunks) {
      this.add(chunk);
    }
  }

  /**
   * Get a chunk by its ID.
   */
  get(id: string): EmbeddingChunk | undefined {
    return this.chunks.get(id);
  }

  /**
   * Get all stored chunks.
   */
  getAll(): EmbeddingChunk[] {
    return Array.from(this.chunks.values());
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
   * Remove all indexed chunks.
   */
  clear(): void {
    this.chunks.clear();
  }
}