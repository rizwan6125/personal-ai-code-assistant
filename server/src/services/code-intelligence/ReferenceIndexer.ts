import ts from "typescript";

import type { Reference } from "./Reference";

/**
 * Extracts symbol references from a TypeScript source file.
 */
export class ReferenceIndexer {
  /**
   * Index every identifier reference in a source file.
   */
  indexSourceFile(
    sourceFile: ts.SourceFile,
    filePath: string,
    relativePath: string
  ): Reference[] {
    const references: Reference[] = [];

    const visit = (node: ts.Node): void => {
      if (
        ts.isIdentifier(node) &&
        this.isReference(node)
      ) {
        const position =
          sourceFile.getLineAndCharacterOfPosition(
            node.getStart()
          );

        references.push({
          name: node.text,
          filePath,
          relativePath,
          line: position.line + 1,
          column: position.character + 1,
          text: node.getText(sourceFile),
        });
      }

      ts.forEachChild(node, visit);
    };

    visit(sourceFile);

    return references;
  }

  /**
   * Returns true if the identifier
   * represents a symbol usage rather
   * than a declaration or syntax node.
   */
  private isReference(
    node: ts.Identifier
  ): boolean {
    const parent = node.parent;

    // -----------------------------
    // Skip declarations
    // -----------------------------

    if (
      (ts.isClassDeclaration(parent) ||
        ts.isFunctionDeclaration(parent) ||
        ts.isInterfaceDeclaration(parent) ||
        ts.isEnumDeclaration(parent) ||
        ts.isTypeAliasDeclaration(parent)) &&
      parent.name === node
    ) {
      return false;
    }

    // -----------------------------
    // Skip variable declarations
    // -----------------------------

    if (
      ts.isVariableDeclaration(parent) &&
      parent.name === node
    ) {
      return false;
    }

    // -----------------------------
    // Skip parameter declarations
    // -----------------------------

    if (
      ts.isParameter(parent) &&
      parent.name === node
    ) {
      return false;
    }

    // -----------------------------
    // Skip imports
    // -----------------------------

    if (
      ts.isImportSpecifier(parent) ||
      ts.isImportClause(parent) ||
      ts.isNamespaceImport(parent) ||
      ts.isImportEqualsDeclaration(parent)
    ) {
      return false;
    }

    // -----------------------------
    // Skip exports
    // -----------------------------

    if (
      ts.isExportSpecifier(parent)
    ) {
      return false;
    }

    // -----------------------------
    // Skip property names:
    // obj.property
    // -----------------------------

    if (
      ts.isPropertyAccessExpression(parent) &&
      parent.name === node
    ) {
      return false;
    }

    // -----------------------------
    // Skip property declarations
    // -----------------------------

    if (
      ts.isPropertyDeclaration(parent) &&
      parent.name === node
    ) {
      return false;
    }

    // -----------------------------
    // Skip method declarations
    // -----------------------------

    if (
      ts.isMethodDeclaration(parent) &&
      parent.name === node
    ) {
      return false;
    }

    // -----------------------------
    // Keep everything else
    // -----------------------------

    return true;
  }
}