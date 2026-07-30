import ts from "typescript";

import type {
  SymbolGraph,
  SymbolNode,
} from "./SymbolGraph";

export class SymbolGraphBuilder {
  build(
    program: ts.Program
  ): SymbolGraph {
    const symbols: SymbolNode[] = [];

    for (const sourceFile of program.getSourceFiles()) {
      if (sourceFile.isDeclarationFile) {
        continue;
      }

      this.visitSourceFile(
        sourceFile,
        symbols
      );
    }

    return {
      symbols,
    };
  }

  /**
   * Visit a source file.
   */
  private visitSourceFile(
    sourceFile: ts.SourceFile,
    symbols: SymbolNode[]
  ): void {
    ts.forEachChild(
      sourceFile,
      node =>
        this.visitNode(
          node,
          sourceFile,
          symbols
        )
    );
  }

  /**
   * Visit AST node.
   */
  private visitNode(
    node: ts.Node,
    sourceFile: ts.SourceFile,
    symbols: SymbolNode[]
  ): void {
    let line = 1;

    try {
      line =
        sourceFile.getLineAndCharacterOfPosition(
          node.getStart(sourceFile)
        ).line + 1;
    } catch (err) {
      console.warn(
        "Skipping node:",
        sourceFile.fileName,
        ts.SyntaxKind[node.kind]
      );

      ts.forEachChild(
        node,
        child =>
          this.visitNode(
            child,
            sourceFile,
            symbols
          )
      );

      return;
    }

    if (
      ts.isClassDeclaration(node) &&
      node.name
    ) {
      symbols.push({
        name: node.name.text,
        kind: "class",
        file: sourceFile.fileName,
        exported: this.isExported(node),
        line,
      });
    }

    if (
      ts.isInterfaceDeclaration(node)
    ) {
      symbols.push({
        name: node.name.text,
        kind: "interface",
        file: sourceFile.fileName,
        exported: this.isExported(node),
        line,
      });
    }

    if (
      ts.isFunctionDeclaration(node) &&
      node.name
    ) {
      symbols.push({
        name: node.name.text,
        kind: "function",
        file: sourceFile.fileName,
        exported: this.isExported(node),
        line,
      });
    }

    if (
      ts.isEnumDeclaration(node)
    ) {
      symbols.push({
        name: node.name.text,
        kind: "enum",
        file: sourceFile.fileName,
        exported: this.isExported(node),
        line,
      });
    }

    if (
      ts.isTypeAliasDeclaration(node)
    ) {
      symbols.push({
        name: node.name.text,
        kind: "type",
        file: sourceFile.fileName,
        exported: this.isExported(node),
        line,
      });
    }

    ts.forEachChild(
      node,
      child =>
        this.visitNode(
          child,
          sourceFile,
          symbols
        )
    );
  }

  /**
   * Check whether a declaration is exported.
   */
  private isExported(
    node: ts.Node
  ): boolean {
    return (
      ts.canHaveModifiers(node) &&
      ts.getModifiers(node)?.some(
        modifier =>
          modifier.kind ===
          ts.SyntaxKind.ExportKeyword
      ) === true
    );
  }
}

export const symbolGraphBuilder =
  new SymbolGraphBuilder();