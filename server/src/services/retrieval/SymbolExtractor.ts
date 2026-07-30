/**
 * Extracts probable code symbols from a user's query.
 */
export class SymbolExtractor {
  /**
   * Matches common TypeScript identifiers:
   * - PascalCase
   * - camelCase
   * - snake_case
   * - kebab-case
   * - dotted access (Service.method)
   */
  private static readonly SYMBOL_REGEX =
    /\b(?:[A-Z][A-Za-z0-9_]*|[a-z][A-Za-z0-9_]*(?:[-_][A-Za-z0-9_]+)?(?:\.[A-Za-z0-9_]+)?)\b/g;

  extract(query: string): string[] {
    const matches =
      query.match(SymbolExtractor.SYMBOL_REGEX);

    if (!matches) {
      return [];
    }

    return [...new Set(matches)];
  }
}