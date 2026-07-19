import { readFile } from "fs/promises";

import type { IndexedFile } from "@personal-ai/shared";

/**
 * Represents the output of the context builder.
 */
export interface BuildContextResult {
  /**
   * Formatted source code context.
   */
  context: string;

  /**
   * Total number of characters included.
   */
  characterCount: number;
}

/**
 * Builds LLM-ready context from retrieved project files.
 */
export class ContextBuilder {
  /**
   * Maximum characters read from a single file.
   */
  private readonly maxCharactersPerFile = 4_000;

  /**
   * Maximum characters returned to the LLM.
   */
  private readonly maxTotalCharacters = 16_000;

  /**
   * Builds formatted context.
   */
  async build(
    files: IndexedFile[]
  ): Promise<BuildContextResult> {
    const sections: string[] = [];
    let totalCharacters = 0;

    for (const file of files) {
      const content = await this.readFileContent(file);

      const section = this.formatSection(
        file,
        content
      );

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
      characterCount: context.length,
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
   * Formats a file for LLM consumption.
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