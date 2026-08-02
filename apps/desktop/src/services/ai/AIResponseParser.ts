import type {
  ChatResponse,
} from "@personal-ai/shared";

import { markdownParser } from "./MarkdownParser";

import type {
  AIWorkflowResponse,
} from "./types";

/**
 * Converts raw LLM responses into
 * structured AI workflow responses.
 */
export class AIResponseParser {
  static parse(
    response: ChatResponse
  ): AIWorkflowResponse {
    const markdown =
      response.message.content;

    const codeBlocks =
      markdownParser.parseCodeBlocks(
        markdown
      );

    return {
      markdown,

      codeBlocks,

      suggestions: [],

      actions: [],
    };
  }
}