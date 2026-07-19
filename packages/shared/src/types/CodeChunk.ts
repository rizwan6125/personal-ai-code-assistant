export interface CodeChunk {
  /**
   * Unique chunk identifier.
   */
  id: string;

  /**
   * Chunk index within the file.
   */
  index: number;

  /**
   * First line number (1-based).
   */
  startLine: number;

  /**
   * Last line number (inclusive).
   */
  endLine: number;

  /**
   * Approximate token count.
   */
  tokenCount: number;

  /**
   * Source code contained in this chunk.
   */
  content: string;
}