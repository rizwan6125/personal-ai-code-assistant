import type { IndexedFile } from "@personal-ai/shared";

import type { FileIndex } from "../indexing";

/**
 * Contract for project retrieval strategies.
 */
export interface Retriever {
  /**
   * Retrieves the most relevant files.
   */
  retrieve(
    index: FileIndex,
    keywords: string[],
    limit?: number
  ): IndexedFile[];
}