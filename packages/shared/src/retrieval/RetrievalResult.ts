import type { IndexedFile } from "../types";
import type { RetrievalStatistics } from "./RetrievalStatistics";

/**
 * Represents the output of the retrieval pipeline.
 */
export interface RetrievalResult {
  /**
   * Retrieved files.
   */
  files: IndexedFile[];

  /**
   * Context sent to the LLM.
   */
  context: string;

  /**
   * Keywords extracted from the query.
   */
  keywords: string[];

  /**
   * Retrieval diagnostics.
   */
  statistics: RetrievalStatistics;
}