import type * as Monaco from "monaco-editor";

import {
  getDefinition,
  getHover,
} from "../services/language";

import type {
  DefinitionRequest,
  HoverRequest,
} from "@personal-ai/shared";

export interface LanguageServiceManagerOptions {
  projectPath: string;
}

export class LanguageServiceManager {
  private static instance: LanguageServiceManager;

  private projectPath = "";

  private constructor() {}

  static getInstance() {
    if (!LanguageServiceManager.instance) {
      LanguageServiceManager.instance =
        new LanguageServiceManager();
    }

    return LanguageServiceManager.instance;
  }

  configure(
    options: LanguageServiceManagerOptions
  ) {
    this.projectPath = options.projectPath;
  }

  private createRequest(
    model: Monaco.editor.ITextModel,
    position: Monaco.Position
  ) {
    return {
      projectPath: this.projectPath,
      filePath: model.uri.fsPath,
      position: model.getOffsetAt(position),
    };
  }

  async provideDefinition(
    model: Monaco.editor.ITextModel,
    position: Monaco.Position
  ) {
    if (!this.projectPath) {
      return null;
    }

    const request: DefinitionRequest =
      this.createRequest(
        model,
        position
      );

    return await getDefinition(request);
  }

  async provideHover(
    model: Monaco.editor.ITextModel,
    position: Monaco.Position
  ) {
    if (!this.projectPath) {
      return null;
    }

    const request: HoverRequest =
      this.createRequest(
        model,
        position
      );

    return await getHover(request);
  }
}