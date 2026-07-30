import type { Symbol } from "./Symbol";

import { codeIntelligenceSessionFactory } from "./CodeIntelligenceSessionFactory";

/**
 * Provides fast symbol lookup using the
 * cached project index.
 */
export class FindSymbolService {
  /**
   * Finds all declarations with the given name.
   */
  findSymbol(
    projectPath: string,
    name: string
  ): Symbol[] {
    const session =
      codeIntelligenceSessionFactory.create(
        projectPath
      );

    if (!session) {
      return [];
    }

    return session.fileIndex.getBySymbol(
      name
    );
  }
}

export const findSymbolService =
  new FindSymbolService();