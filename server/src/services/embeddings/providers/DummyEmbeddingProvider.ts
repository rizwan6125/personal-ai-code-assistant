import type { Embedding } from "@personal-ai/shared";

import type { EmbeddingProvider } from "./EmbeddingProvider";

/**
 * Temporary embedding provider.
 *
 * Generates deterministic vectors for development.
 */
export class DummyEmbeddingProvider implements EmbeddingProvider {
  async generateEmbedding(text: string): Promise<Embedding> {
    const vector: number[] = [];

    for (let i = 0; i < 384; i++) {
      const value =
        text.length === 0
          ? 0
          : text.charCodeAt(i % text.length) / 255;

      vector.push(value);
    }

    return {
      model: "dummy",
      vector,
    };
  }
}