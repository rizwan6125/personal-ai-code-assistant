import { performance } from "node:perf_hooks";

import type {
  RetrievalResult,
} from "@personal-ai/shared";

import { projectStore } from "../indexing";

import { ContextBuilder } from "./ContextBuilder";
import { HybridRetriever } from "./HybridRetriever";
import { QueryAnalyzer } from "./QueryAnalyzer";

/**
 * Coordinates project retrieval strategies.
 */
export class RetrievalService {
  /**
   * Analyzes the user's query.
   */
  private readonly queryAnalyzer =
    new QueryAnalyzer();

  /**
   * Hybrid keyword + semantic retriever.
   */
  private readonly hybridRetriever =
    new HybridRetriever();

  /**
   * Builds the final LLM context.
   */
  private readonly contextBuilder =
    new ContextBuilder();

  /**
   * Retrieves relevant files and builds an LLM-ready context.
   */
  async retrieveContext(
    query: string,
    limit = 20
  ): Promise<RetrievalResult> {
    const startedAt =
      performance.now();

    const keywords =
      this.queryAnalyzer.analyze(query);

    const projects =
      projectStore.getProjects();

    if (projects.length === 0) {
      return {
        files: [],
        context: "",
        keywords,
        statistics: {
          fileCount: 0,
          characterCount: 0,
          durationMs:
            performance.now() -
            startedAt,
        },
      };
    }

    const projectPath =
      projects[0];

    const index =
      projectStore.get(projectPath);

    if (!index) {
      return {
        files: [],
        context: "",
        keywords,
        statistics: {
          fileCount: 0,
          characterCount: 0,
          durationMs:
            performance.now() -
            startedAt,
        },
      };
    }

    const retrievedFiles =
      await this.hybridRetriever.retrieve(
        index,
        query,
        keywords,
        limit
      );

    const {
      context,
      characterCount,
    } =
      await this.contextBuilder.build(
        retrievedFiles
      );

    const durationMs =
      performance.now() -
      startedAt;

    return {
      files: retrievedFiles,
      context,
      keywords,
      statistics: {
        fileCount:
          retrievedFiles.length,
        characterCount,
        durationMs,
      },
    };
  }

  /**
   * Clears retrieval state.
   */
  invalidate(): void {
    // Reserved for future caching.
  }
}

/**
 * Shared singleton instance.
 */
export const retrievalService =
  new RetrievalService();