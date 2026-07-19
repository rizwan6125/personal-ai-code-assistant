import { CodeChunk } from "./CodeChunk";
import { Embedding } from "./Embedding";

export interface EmbeddingChunk {
  /**
   * Unique chunk identifier.
   */
  id: string;

  /**
   * Project-relative file path.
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