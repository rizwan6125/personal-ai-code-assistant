/**
 * Represents a vector embedding generated
 * by an embedding model.
 */
export interface Embedding {
  /**
   * Name of the embedding model.
   */
  model: string;

  /**
   * Embedding vector.
   */
  vector: number[];
}