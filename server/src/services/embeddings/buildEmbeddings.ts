import type {
  AIContext,
  EmbeddingChunk,
} from "@personal-ai/shared";

import { EMBEDDING_CONFIG } from "../../config/embeddings";

import type { EmbeddingProvider } from "./providers/EmbeddingProvider";
import { VectorIndex } from "./VectorIndex";

/**
 * Generates embeddings for every code chunk
 * in the project.
 */
export async function buildEmbeddings(
  context: AIContext,
  provider: EmbeddingProvider,
  vectorIndex: VectorIndex
): Promise<VectorIndex> {
  // Clear previous embeddings
  vectorIndex.clear();

  // Flatten all chunks into a single collection
  const tasks = context.files.flatMap((file) =>
    file.chunks.map((chunk) => ({
      file,
      chunk,
    }))
  );

  console.log(`Generating embeddings for ${tasks.length} chunks...`);

  // Process chunks in batches
  for (
    let i = 0;
    i < tasks.length;
    i += EMBEDDING_CONFIG.MAX_CONCURRENT_REQUESTS
  ) {
    const batch = tasks.slice(
      i,
      i + EMBEDDING_CONFIG.MAX_CONCURRENT_REQUESTS
    );

    const embeddingChunks = await Promise.all(
      batch.map(async ({ file, chunk }) => {
        const embedding = await provider.generateEmbedding(
          chunk.content
        );

        return {
          id: chunk.id,
          relativePath: file.relativePath,
          language: file.language,
          chunk,
          embedding,
        } satisfies EmbeddingChunk;
      })
    );

    vectorIndex.addMany(embeddingChunks);

    console.log(
      `Processed ${Math.min(
        i + EMBEDDING_CONFIG.MAX_CONCURRENT_REQUESTS,
        tasks.length
      )}/${tasks.length} chunks`
    );
  }

  console.log(
    `Embedding generation complete. Indexed ${vectorIndex.size()} chunks.`
  );

  return vectorIndex;
}