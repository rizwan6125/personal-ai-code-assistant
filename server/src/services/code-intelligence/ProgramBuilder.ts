import ts from "typescript";

/**
 * Builds a TypeScript Program for a project.
 *
 * The Program provides semantic information
 * through the TypeChecker and is the
 * foundation for advanced code intelligence.
 */
export class ProgramBuilder {
  build(
    rootFiles: string[]
  ): ts.Program {
    return ts.createProgram({
      rootNames: rootFiles,
      options: {
        target: ts.ScriptTarget.Latest,
        module: ts.ModuleKind.ESNext,
        moduleResolution:
          ts.ModuleResolutionKind.NodeJs,
        allowJs: false,
        checkJs: false,
        skipLibCheck: true,
      },
    });
  }
}

export const programBuilder =
  new ProgramBuilder();