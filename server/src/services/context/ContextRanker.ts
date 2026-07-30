export interface ContextCandidate {
  filePath: string;
  content: string;
  score: number;
}

/**
 * Responsible for ranking retrieved
 * context before it is sent to the LLM.
 */
export class ContextRanker {
  rank(
    candidates: ContextCandidate[]
  ): ContextCandidate[] {
    return candidates.sort(
      (a, b) => b.score - a.score
    );
  }
}

export const contextRanker =
  new ContextRanker();