import type { Reference } from "./Reference";

import { codeIntelligenceSessionFactory } from "./CodeIntelligenceSessionFactory";

/**
 * Finds every indexed reference
 * to a symbol.
 */
export class FindReferencesService {
  /**
   * Returns every indexed usage
   * of the requested symbol.
   */
  findReferences(
    projectPath: string,
    symbolName: string
  ): Reference[] {
    const session =
      codeIntelligenceSessionFactory.create(
        projectPath
      );

    if (!session) {
      return [];
    }

    return session.fileIndex.getReferences(
      symbolName
    );
  }
}

export const findReferencesService =
  new FindReferencesService();