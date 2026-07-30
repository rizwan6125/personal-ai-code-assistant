import ts from "typescript";

/**
 * Creates a LanguageServiceHost
 * for a TypeScript project.
 */
export class LanguageServiceHost
  implements ts.LanguageServiceHost
{
  constructor(
    private readonly rootFiles: string[],
    private readonly compilerOptions: ts.CompilerOptions
  ) {}

  getCompilationSettings(): ts.CompilerOptions {
    return this.compilerOptions;
  }

  getScriptFileNames(): string[] {
    return this.rootFiles;
  }

  getScriptVersion(): string {
    return "1";
  }

  getScriptSnapshot(
    fileName: string
  ): ts.IScriptSnapshot | undefined {
    if (!ts.sys.fileExists(fileName)) {
      return;
    }

    const text =
      ts.sys.readFile(fileName);

    if (text === undefined) {
      return;
    }

    return ts.ScriptSnapshot.fromString(
      text
    );
  }

  getCurrentDirectory(): string {
    return ts.sys.getCurrentDirectory();
  }

  getDefaultLibFileName(
    options: ts.CompilerOptions
  ): string {
    return ts.getDefaultLibFilePath(
      options
    );
  }

  fileExists(
    fileName: string
  ): boolean {
    return ts.sys.fileExists(fileName);
  }

  readFile(
    fileName: string
  ): string | undefined {
    return ts.sys.readFile(fileName);
  }

  readDirectory = ts.sys.readDirectory;

  directoryExists = ts.sys.directoryExists;

  getDirectories = ts.sys.getDirectories;
}

export const languageServiceHost =
  LanguageServiceHost;