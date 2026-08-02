import * as path from "path";
import ts from "typescript";

import {
  ReferenceLocation,
  ReferencesRequest,
} from "@personal-ai/shared";

import { LanguageServiceHost } from "./LanguageServiceHost";

export class ReferenceService {
  constructor(
    private readonly languageService: ts.LanguageService,
    private readonly host: LanguageServiceHost
  ) {}

  getReferences(
    request: ReferencesRequest
  ): ReferenceLocation[] {
    const absolutePath = path.resolve(request.filePath);

    const program =
      this.languageService.getProgram();

    if (!program) {
      return [];
    }

    const sourceFile =
      program.getSourceFile(absolutePath);

    if (!sourceFile) {
      return [];
    }

    const position =
      ts.getPositionOfLineAndCharacter(
        sourceFile,
        request.line,
        request.column
      );

    const references =
      this.languageService.getReferencesAtPosition(
        absolutePath,
        position
      );

    if (!references) {
      return [];
    }

    return references.map((reference) => ({
      filePath: reference.fileName,

      relativePath: path.relative(
        this.host.getProjectRoot(),
        reference.fileName
      ),

      textSpan: {
        start: reference.textSpan.start,
        length: reference.textSpan.length,
      },

      isDefinition: reference.isDefinition,
    }));
  }
}