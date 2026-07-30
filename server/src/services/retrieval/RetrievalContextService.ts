import type { FileIndex } from "../indexing";

import { ContextBuilder } from "./ContextBuilder";
import { HybridRetriever } from "./HybridRetriever";
import { QueryAnalyzer } from "./QueryAnalyzer";

export class RetrievalContextService {
  private readonly analyzer =
    new QueryAnalyzer();

  private readonly retriever =
    new HybridRetriever();

  private readonly contextBuilder =
    new ContextBuilder();

  async build(
    index: FileIndex,
    query: string
  ): Promise<string | undefined> {
    const analysis =
      this.analyzer.analyze(query);

    const files =
      await this.retriever.retrieve(
        index,
        query,
        analysis.keywords
      );

    if (files.length === 0) {
      return undefined;
    }

    const result =
      await this.contextBuilder.build(
        files
      );

    return result.context;
  }
}