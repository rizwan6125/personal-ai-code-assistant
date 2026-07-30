import ts from "typescript";

import type { Symbol } from "./Symbol";

/**
 * Locates the declaration node for a symbol
 * within a parsed TypeScript source file.
 *
 * This class does not read files or parse
 * source code. It only searches an existing AST.
 */
export class DeclarationFinder {
  /**
   * Finds the declaration node matching
   * the supplied symbol.
   */
  find(
    sourceFile: ts.SourceFile,
    symbol: Symbol
  ): ts.Node | undefined {
    for (const statement of sourceFile.statements) {
      if (
        this.matchesDeclaration(
          statement,
          symbol
        )
      ) {
        return statement;
      }
    }

    return undefined;
  }

  /**
   * Determines whether a declaration node
   * matches the requested symbol.
   */
  private matchesDeclaration(
    node: ts.Statement,
    symbol: Symbol
  ): boolean {
    if (
      ts.isClassDeclaration(node) ||
      ts.isInterfaceDeclaration(node) ||
      ts.isFunctionDeclaration(node) ||
      ts.isEnumDeclaration(node) ||
      ts.isTypeAliasDeclaration(node)
    ) {
      return (
        node.name?.text === symbol.name
      );
    }

    return false;
  }
}

export const declarationFinder =
  new DeclarationFinder();