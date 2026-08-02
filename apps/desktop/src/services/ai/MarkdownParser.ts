import type {
  CodeBlock,
} from "./types";

/**
 * Parses markdown returned by the AI.
 *
 * Responsibilities:
 * - Preserve original markdown
 * - Extract fenced code blocks
 * - Detect language
 */
export class MarkdownParser {
  /**
   * Extracts every fenced code block.
   */
  parseCodeBlocks(
    markdown: string
  ): CodeBlock[] {
    const blocks: CodeBlock[] = [];

    const regex =
      /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;

    let match:
      | RegExpExecArray
      | null;

    while (
      (match = regex.exec(markdown))
    ) {
      blocks.push({
        language:
          match[1] || "text",

        code:
          match[2].trim(),
      });
    }

    return blocks;
  }
}

/**
 * Shared singleton.
 */
export const markdownParser =
  new MarkdownParser();