import { performance } from "node:perf_hooks";

import type {
  RetrievalResult,
} from "@personal-ai/shared";

import { repositoryContextBuilder } from "../analysis/RepositoryContextBuilder";
import { projectStore } from "../indexing";

import { ContextBuilder } from "./ContextBuilder";
import { HybridRetriever } from "./HybridRetriever";
import { QueryAnalyzer } from "./QueryAnalyzer";

/**
 * Coordinates project retrieval strategies.
 */
export class RetrievalService {
  /**
   * Shared services.
   */
  private readonly queryAnalyzer =
    new QueryAnalyzer();

  private readonly hybridRetriever =
    new HybridRetriever();

  private readonly contextBuilder =
    new ContextBuilder();

  /**
   * Repository intelligence.
   */
  private readonly repositoryContextBuilder =
    repositoryContextBuilder;

  /**
   * Retrieves relevant files and builds an LLM-ready context.
   */
  async retrieveContext(
    query: string,
    limit = 20
  ): Promise<RetrievalResult> {
    const startedAt =
      performance.now();

    const analysis =
      this.queryAnalyzer.analyze(query);

    const keywords =
      analysis.keywords;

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

    /**
     * Repository-level context.
     */
    const repositoryContext =
      this.repositoryContextBuilder.build(
        query
      );

    /**
     * File retrieval.
     */
    const retrievedFiles =
      await this.hybridRetriever.retrieve(
        index,
        query,
        keywords,
        limit
      );

    /**
     * Build source-code context.
     */
    const {
      context,
    } =
      await this.contextBuilder.build(
        retrievedFiles
      );

    /**
     * Merge repository context with
     * source-code context.
     *
     * Later this will move into the
     * PromptBuilder.
     */
    const finalContext = `
Repository Overview

${repositoryContext.architecture}

------------------------------

${context}
`;

    return {
      files: retrievedFiles,
      context: finalContext,
      keywords,
      statistics: {
        fileCount:
          retrievedFiles.length,
        characterCount:
          finalContext.length,
        durationMs:
          performance.now() -
          startedAt,
      },
    };
  }

  /**
   * Reserved for future caching.
   */
  invalidate(): void {}
}

/**
 * Shared singleton.
 */
export const retrievalService =
  new RetrievalService();