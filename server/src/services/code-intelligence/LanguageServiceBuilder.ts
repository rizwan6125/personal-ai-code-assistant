import ts from "typescript";

import { LanguageServiceHost } from "./LanguageServiceHost";

/**
 * Builds a cached TypeScript
 * LanguageService.
 */
export class LanguageServiceBuilder {
  build(
    rootFiles: string[]
  ): ts.LanguageService {
    const compilerOptions: ts.CompilerOptions = {
      target: ts.ScriptTarget.Latest,
      module: ts.ModuleKind.ESNext,
      moduleResolution:
        ts.ModuleResolutionKind.NodeJs,
      allowJs: false,
      checkJs: false,
      skipLibCheck: true,
    };

    const host =
      new LanguageServiceHost(
        rootFiles,
        compilerOptions
      );

    return ts.createLanguageService(
      host
    );
  }
}

export const languageServiceBuilder =
  new LanguageServiceBuilder();