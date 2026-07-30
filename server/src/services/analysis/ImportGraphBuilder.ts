import path from "path";
import ts from "typescript";

import {
  dependencyGraph,
} from "./DependencyGraph";

/**
 * Builds the repository import graph
 * using the TypeScript AST.
 */
export class ImportGraphBuilder {
  /**
   * Build dependency graph.
   */
  build(
    program: ts.Program
  ): void {
    dependencyGraph.clear();

    for (const sourceFile of program.getSourceFiles()) {
      if (
        sourceFile.isDeclarationFile
      ) {
        continue;
      }

      this.visitSourceFile(
        sourceFile
      );
    }

    console.log(
      `Dependency graph: ${
        dependencyGraph.getSummary()
          .dependencies
      } edges`
    );
  }

  /**
   * Visit a source file.
   */
  private visitSourceFile(
    sourceFile: ts.SourceFile
  ): void {
    const currentFile =
      path.normalize(
        sourceFile.fileName
      );

    ts.forEachChild(
      sourceFile,
      node => {
        this.visitNode(
          node,
          currentFile
        );
      }
    );
  }

  /**
   * Visit AST node.
   */
  private visitNode(
    node: ts.Node,
    currentFile: string
  ): void {
    if (
      ts.isImportDeclaration(node)
    ) {
      this.addModuleDependency(
        currentFile,
        node.moduleSpecifier
      );
    }

    if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier
    ) {
      this.addModuleDependency(
        currentFile,
        node.moduleSpecifier
      );
    }

    ts.forEachChild(node, child =>
      this.visitNode(
        child,
        currentFile
      )
    );
  }

  /**
   * Register dependency.
   */
  private addModuleDependency(
    currentFile: string,
    moduleSpecifier:
      | ts.Expression
      | undefined
  ): void {
    if (
      !moduleSpecifier ||
      !ts.isStringLiteral(
        moduleSpecifier
      )
    ) {
      return;
    }

    const specifier =
      moduleSpecifier.text;

    // Ignore external packages for now.
    if (
      !specifier.startsWith(".")
    ) {
      return;
    }

    const target =
      path.normalize(
        path.resolve(
          path.dirname(
            currentFile
          ),
          specifier
        )
      );

    dependencyGraph.addEdge(
      currentFile,
      target,
      "import"
    );
  }
}

/**
 * Shared singleton.
 */
export const importGraphBuilder =
  new ImportGraphBuilder();