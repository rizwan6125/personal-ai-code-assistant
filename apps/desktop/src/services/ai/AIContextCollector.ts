export interface AIContextCollectorRequest {
  prompt: string;

  filename?: string;
}

export interface EditorContext {
  filePath?: string;

  fileName?: string;

  language?: string;

  selectedText?: string;

  cursorLine?: number;

  cursorColumn?: number;
}

export class AIContextCollector {
  async collect(
    request: AIContextCollectorRequest
  ): Promise<EditorContext> {
    return {
      filePath: request.filename,

      fileName: request.filename
        ?.split(/[\\/]/)
        .pop(),

      language: undefined,

      selectedText: request.prompt,

      cursorLine: undefined,

      cursorColumn: undefined,
    };
  }
}

export const aiContextCollector =
  new AIContextCollector();