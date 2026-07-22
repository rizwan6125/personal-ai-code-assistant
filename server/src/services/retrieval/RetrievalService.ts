import { performance } from "node:perf_hooks";

import type {
  IndexedFile,
  RetrievalResult,
} from "@personal-ai/shared";

import { projectStore } from "../indexing";

import { ContextBuilder } from "./ContextBuilder";
import { KeywordRetriever } from "./KeywordRetriever";
import { ProjectVocabulary } from "./ProjectVocabulary";
import { QueryAnalyzer } from "./QueryAnalyzer";

/**
 * Coordinates project retrieval strategies.
 */
export class RetrievalService {
  private readonly queryAnalyzer =
    new QueryAnalyzer();

  private readonly keywordRetriever =
    new KeywordRetriever();

  private readonly projectVocabulary =
    new ProjectVocabulary();

  private readonly contextBuilder =
    new ContextBuilder();

  /**
   * Cached project vocabulary.
   */
  private vocabulary?: Set<string>;

  /**
   * Retrieves the most relevant files for the provided keywords.
   */
  retrieve(
    keywords: string[],
    limit = 10
  ): IndexedFile[] {
    // NOTE:
    // RetrievalService is not yet integrated into the chat pipeline.
    // We'll complete the multi-project integration in Phase 11.
    const projects = projectStore.getProjects();

    if (projects.length === 0) {
      return [];
    }

    const projectPath = projects[0];

    const index = projectStore.get(projectPath);

    if (!index) {
      return [];
    }

    // Build the vocabulary once per indexed project.
    this.vocabulary ??=
      this.projectVocabulary.build(index);

    return this.keywordRetriever.retrieve(
      index,
      keywords,
      limit
    );
  }

  /**
   * Retrieves relevant files and builds an LLM-ready retrieval result.
   */
  async retrieveContext(
    query: string,
    limit = 10
  ): Promise<RetrievalResult> {
    const startedAt = performance.now();

    const keywords =
      this.queryAnalyzer.analyze(query);

    const files = this.retrieve(
      keywords,
      limit
    );

    const {
      context,
      characterCount,
    } = await this.contextBuilder.build(
      files
    );

    const durationMs =
      performance.now() - startedAt;

    return {
      files,
      context,
      keywords,
      statistics: {
        fileCount: files.length,
        characterCount,
        durationMs,
      },
    };
  }

  /**
   * Clears cached retrieval state.
   * Call this after rebuilding the project index.
   */
  invalidate(): void {
    this.vocabulary = undefined;
  }
}

/**
 * Shared singleton instance.
 */
export const retrievalService =
  new RetrievalService();