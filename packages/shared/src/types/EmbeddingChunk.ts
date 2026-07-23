import type { CodeChunk } from "./CodeChunk";
import type { Embedding } from "./Embedding";

export interface EmbeddingChunk {
  /**
   * Unique chunk identifier.
   */
  id: string;

  /**
   * Absolute file path.
   */
  filePath: string;

  /**
   * Project-relative path.
   */
  relativePath: string;

  /**
   * Programming language.
   */
  language: string;

  /**
   * Original code chunk.
   */
  chunk: CodeChunk;

  /**
   * Vector embedding.
   */
  embedding: Embedding;
}