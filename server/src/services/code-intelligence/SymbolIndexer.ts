import ts from "typescript";

import { parseSourceFile } from "./TypeScriptParser";
import type { Symbol } from "./Symbol";
import { SymbolKind } from "./SymbolKind";

/**
 * Extracts top-level TypeScript symbols
 * from a source file.
 */
export class SymbolIndexer {
  /**
   * Index all supported symbols in a file.
   *
   * Convenience overload that parses the file.
   */
  async indexFile(
    filePath: string,
    relativePath: string
  ): Promise<Symbol[]> {
    const sourceFile =
      await parseSourceFile(filePath);

    return this.indexSourceFile(
      sourceFile,
      filePath,
      relativePath
    );
  }

  /**
   * Index all supported symbols from an
   * already parsed SourceFile.
   */
  indexSourceFile(
    sourceFile: ts.SourceFile,
    filePath: string,
    relativePath: string
  ): Symbol[] {
    const symbols: Symbol[] = [];

    for (const statement of sourceFile.statements) {
      const symbol =
        this.extractSymbol(
          statement,
          sourceFile,
          filePath,
          relativePath
        );

      if (symbol) {
        symbols.push(symbol);
      }
    }

    return symbols;
  }

  /**
   * Converts a TypeScript node
   * into a Symbol.
   */
  private extractSymbol(
    node: ts.Node,
    sourceFile: ts.SourceFile,
    filePath: string,
    relativePath: string
  ): Symbol | undefined {
    let kind: SymbolKind | undefined;

    if (ts.isClassDeclaration(node))
      kind = SymbolKind.CLASS;
    else if (
      ts.isInterfaceDeclaration(node)
    )
      kind = SymbolKind.INTERFACE;
    else if (
      ts.isFunctionDeclaration(node)
    )
      kind = SymbolKind.FUNCTION;
    else if (ts.isEnumDeclaration(node))
      kind = SymbolKind.ENUM;
    else if (
      ts.isTypeAliasDeclaration(node)
    )
      kind = SymbolKind.TYPE_ALIAS;
    else return;

    if (!node.name) {
      return;
    }

    const position =
      sourceFile.getLineAndCharacterOfPosition(
        node.name.getStart()
      );

    return {
      name: node.name.text,
      kind,
      filePath,
      relativePath,
      line: position.line + 1,
      column: position.character + 1,
    };
  }
}