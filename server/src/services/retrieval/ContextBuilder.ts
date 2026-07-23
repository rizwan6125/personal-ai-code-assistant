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
}

/**
 * Builds an LLM-ready context from retrieved files.
 *
 * Responsibilities:
 *  - Read project files
 *  - Truncate large files
 *  - Respect the overall prompt budget
 *  - Format code blocks for the LLM
 */
export class ContextBuilder {
  constructor(
    /**
     * Maximum characters read from a single file.
     */
    private readonly maxCharactersPerFile = 4_000,

    /**
     * Maximum total context sent to the LLM.
     */
    private readonly maxTotalCharacters = 100_000
  ) {}

  /**
   * Builds formatted context.
   */
  async build(
    files: IndexedFile[]
  ): Promise<BuildContextResult> {
    const sections: string[] = [];
    let totalCharacters = 0;

    for (const file of files) {
      const content =
        await this.readFileContent(file);

      const section =
        this.formatSection(
          file,
          content
        );

      // Respect prompt budget.
      if (
        totalCharacters + section.length >
        this.maxTotalCharacters
      ) {
        break;
      }

      sections.push(section);
      totalCharacters += section.length;
    }

    const context = sections.join(
      "\n\n----------------------------------------\n\n"
    );

    return {
      context,
      characterCount: totalCharacters,
    };
  }

  /**
   * Reads and truncates file content.
   */
  private async readFileContent(
    file: IndexedFile
  ): Promise<string> {
    const content = await readFile(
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
  }

  /**
   * Formats a file for the LLM.
   */
  private formatSection(
    file: IndexedFile,
    content: string
  ): string {
    return [
      `File: ${file.relativePath}`,
      "",
      "```" + file.extension,
      content,
      "```",
    ].join("\n");
  }
}