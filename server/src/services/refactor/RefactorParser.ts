import type { ChatResponse } from "@personal-ai/shared";

import type { RefactorResult } from "./RefactorResult";

export class RefactorParser {
  parse(
    response: ChatResponse
  ): RefactorResult {
    const markdown =
      response.message?.content ?? "";

    const explanation =
      this.extractExplanation(
        markdown
      );

    const {
      language,
      code,
    } = this.extractCodeBlock(
      markdown
    );

    return {
      markdown,

      explanation,

      originalCode: "",

      refactoredCode: code,

      language,
    };
  }

  /**
   * Extract markdown before the
   * first fenced code block.
   */
  private extractExplanation(
    markdown: string
  ): string {
    const match =
      markdown.match(
        /([\s\S]*?)```/
      );

    return (
      match?.[1]?.trim() ??
      markdown.trim()
    );
  }

  /**
   * Extract first fenced code block.
   */
  private extractCodeBlock(
    markdown: string
  ): {
    language: string;

    code: string;
  } {
    const match =
      markdown.match(
        /```(\w+)?\n([\s\S]*?)```/
      );

    if (!match) {
      return {
        language: "text",

        code: "",
      };
    }

    return {
      language:
        match[1] ?? "text",

      code:
        match[2].trim(),
    };
  }
}

/**
 * Shared singleton.
 */
export const refactorParser =
  new RefactorParser();