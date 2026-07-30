import { ContextService } from "../context";

import { buildEmbeddings } from "./buildEmbeddings";
import { vectorStore } from "./vectorStore";
import { OllamaEmbeddingProvider } from "./providers/OllamaEmbeddingProvider";

/**
 * Coordinates semantic indexing.
 */
export class EmbeddingService {
  private readonly contextService =
    new ContextService();

  private readonly provider =
    new OllamaEmbeddingProvider();

  /**
   * Builds embeddings for an entire project.
   */
  async indexProject(
    projectPath: string
  ): Promise<void> {
    try {
      const context =
        await this.contextService.build(
          projectPath
        );

      if (context.files.length === 0) {
        return;
      }

      await buildEmbeddings(
        context,
        this.provider,
        vectorStore
      );
    } catch (error) {
      throw new Error(
        `Failed to build embeddings for '${projectPath}': ${
          error instanceof Error
            ? error.message
            : "Unknown error"
        }`
      );
    }
  }

  /**
   * Foundation for incremental indexing.
   *
   * Currently delegates to a full project rebuild.
   * In the next phase this will:
   * - remove embeddings for the changed file
   * - rebuild embeddings only for that file
   * - update the vector store
   */
  async indexFile(
    projectPath: string,
    filePath: string
  ): Promise<void> {
    // Placeholder for incremental indexing.
    console.log(
      `Updating embeddings for ${filePath}`
    );

    await this.indexProject(
      projectPath
    );
  }
}

/**
 * Shared singleton.
 */
export const embeddingService =
  new EmbeddingService();