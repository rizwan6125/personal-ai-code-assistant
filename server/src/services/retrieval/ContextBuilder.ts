import { readFile } from "node:fs/promises";

import type { IndexedFile } from "@personal-ai/shared";

/**
 * Result returned after building LLM context.
 */
export interface BuildContextResult {
  /**
   * Formatted context string.
   */
  context: string;

  /**
   * Total characters included.
   */
  characterCount: number;

  /**
   * Files successfully included.
   */
  includedFiles: number;
}

/**
 * Builds an LLM-ready context.
 */
export class ContextBuilder {
  constructor(
    /**
     * Maximum characters read
     * from a single file.
     */
    private readonly maxCharactersPerFile = 4_000,

    /**
     * Maximum total prompt size.
     */
    private readonly maxTotalCharacters = 100_000
  ) {}

  /**
   * Build context.
   */
  async build(
    files: IndexedFile[]
  ): Promise<BuildContextResult> {
    const sections: string[] = [];

    let totalCharacters = 0;
    let includedFiles = 0;

    for (const file of files) {
      const content =
        await this.readFileContent(file);

      if (!content) {
        continue;
      }

      const section =
        this.formatSection(
          file,
          content
        );

      if (
        totalCharacters +
          section.length >
        this.maxTotalCharacters
      ) {
        break;
      }

      sections.push(section);

      totalCharacters +=
        section.length;

      includedFiles++;
    }

    return {
      context: sections.join(
        "\n\n----------------------------------------\n\n"
      ),
      characterCount:
        totalCharacters,
      includedFiles,
    };
  }

  /**
   * Read file safely.
   */
  private async readFileContent(
    file: IndexedFile
  ): Promise<string | null> {
    try {
      const content =
        await readFile(
          file.path,
          "utf8"
        );

      if (
        content.length <=
        this.maxCharactersPerFile
      ) {
        return content;
      }

      return (
        content.slice(
          0,
          this.maxCharactersPerFile
        ) +
        "\n\n... [File truncated]"
      );
    } catch (error) {
      console.warn(
        `Failed to read ${file.relativePath}:`,
        error
      );

      return null;
    }
  }

  /**
   * Format one file.
   */
  private formatSection(
    file: IndexedFile,
    content: string
  ): string {
    return [
      `File: ${file.relativePath}`,
      `Extension: ${file.extension}`,
      "",
      "```" + file.extension,
      content,
      "```",
    ].join("\n");
  }
}

/**
 * Shared singleton.
 */
export const contextBuilder =
  new ContextBuilder();