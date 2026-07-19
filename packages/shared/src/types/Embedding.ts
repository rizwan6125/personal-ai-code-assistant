export interface Embedding {
  /**
   * Embedding model name.
   */
  model: string;

  /**
   * Numerical vector.
   */
  vector: number[];
}