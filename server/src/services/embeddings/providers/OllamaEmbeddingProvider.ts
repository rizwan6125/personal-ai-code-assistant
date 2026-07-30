import type { Embedding } from "@personal-ai/shared";

import { EMBEDDING_CONFIG } from "../../../config/embeddings";

import type { EmbeddingProvider } from "./EmbeddingProvider";

interface OllamaEmbeddingResponse {
  embeddings: number[][];
}

/**
 * Generates embeddings using Ollama.
 */
export class OllamaEmbeddingProvider
  implements EmbeddingProvider
{
  async generateEmbedding(
    text: string
  ): Promise<Embedding> {
    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      EMBEDDING_CONFIG.TIMEOUT
    );

    try {
      
      console.log(
  "Embedding request length:",
  text.length
);

console.log("========== REQUEST ==========");
console.log("Length:", text.length);
console.log(
  "Preview:",
  JSON.stringify(text.substring(0, 100))
);
console.log("=============================");

        const response = await fetch(
        `${EMBEDDING_CONFIG.BASE_URL}/api/embed`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: EMBEDDING_CONFIG.MODEL,
            input: text,
          }),
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
          `Embedding request failed (${response.status})\n${errorText}`
        );
      }



      const data = await response.json();

console.log("========== OLLAMA RESPONSE ==========");
console.dir(data, { depth: null });
console.log("=====================================");

if (
  !data.embeddings ||
  data.embeddings.length === 0
) {
  throw new Error("No embedding returned from Ollama.");
}

return {
  model: EMBEDDING_CONFIG.MODEL,
  vector: data.embeddings[0],
};

      if (
        !data.embeddings ||
        data.embeddings.length === 0
      ) {
        throw new Error(
          "No embedding returned from Ollama."
        );
      }

      return {
        model: EMBEDDING_CONFIG.MODEL,
        vector: data.embeddings[0],
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}