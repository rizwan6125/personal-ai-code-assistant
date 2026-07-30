import type * as Monaco from "monaco-editor";

import { getDefinition } from "../services/language";

export interface LanguageServiceManagerOptions {
  projectPath: string;
}

export class LanguageServiceManager {
  private static instance: LanguageServiceManager;

  private projectPath = "";

  private constructor() { }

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

    console.log("====================================");
    console.log("LanguageServiceManager.configure()");
    console.log("projectPath:", this.projectPath);
    console.log("====================================");
  }

  async provideDefinition(
    model: Monaco.editor.ITextModel,
    position: Monaco.Position
  ) {
    console.log("");
    console.log("====================================");
    console.log("🔥 provideDefinition()");
    console.log("====================================");

    try {
      console.log("projectPath:", this.projectPath);

      if (!this.projectPath) {
        console.warn("❌ projectPath is empty");
        return null;
      }

      console.log("model.uri:", model.uri.toString());
      console.log("model.uri.fsPath:", model.uri.fsPath);
      console.log("model.uri.path:", model.uri.path);

      console.log("position:", position);

      // 👇 ADD THESE LINES HERE
      const word = model.getWordAtPosition(position);
      console.log("Word:", word?.word);

      const offset = model.getOffsetAt(position);

      console.log("offset:", offset);

      const request = {
        projectPath: this.projectPath,
        filePath: model.uri.fsPath,
        position: offset,
      };

      console.log("====================================");
      console.log("📤 Request");
      console.log(request);
      console.log("====================================");

      console.log("➡ Calling getDefinition()...");

      const result = await getDefinition(request);

      console.log("⬅ getDefinition() returned:");
      console.log(result);

      console.log("====================================");

      return result;
    } catch (error) {
      console.error("❌ provideDefinition() failed");
      console.error(error);

      return null;
    }
  }
}