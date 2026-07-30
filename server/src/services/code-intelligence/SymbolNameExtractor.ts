/**
 * Extracts a probable symbol name from a
 * natural language question.
 *
 * Examples:
 *
 * Explain ChatService
 * → ChatService
 *
 * Review ProjectIndexer
 * → ProjectIndexer
 *
 * Where is ContextService defined?
 * → ContextService
 */
export class SymbolNameExtractor {
  extract(
    question: string
  ): string | undefined {
    const match = question.match(
      /\b([A-Z][A-Za-z0-9_]*)\b/
    );

    return match?.[1];
  }
}

export const symbolNameExtractor =
  new SymbolNameExtractor();