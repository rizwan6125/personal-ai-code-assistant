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
   * Builds embeddings for an indexed project.
   */
  async indexProject(
    projectPath: string
  ): Promise<void> {
    console.log(
      "Building AI context..."
    );

    const context =
      await this.contextService.build(
        projectPath
      );

    console.log(
      `Context contains ${context.files.length} files.`
    );

    await buildEmbeddings(
      context,
      this.provider,
      vectorStore
    );

    console.log(
      `Semantic index ready (${vectorStore.size()} chunks).`
    );
  }
}

/**
 * Shared singleton.
 */
export const embeddingService =
  new EmbeddingService();