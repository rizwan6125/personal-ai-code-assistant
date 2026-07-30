import type {
  AIContext,
  ContextFile,
} from "@personal-ai/shared";

/**
 * Formats repository context
 * for inclusion in AI prompts.
 */
export class ContextPromptFormatter {
  format(
    context: AIContext
  ): string {
    const sections: string[] = [];

    sections.push(
      "# Repository Summary",
      context.repositorySummary,
      ""
    );

    sections.push(
      "# Project Information",
      `Project: ${context.projectName}`,
      `Files Indexed: ${context.totalFiles}`,
      ""
    );

    if (context.files.length > 0) {
      sections.push("# Relevant Files");

      for (const file of context.files) {
        sections.push(
          this.formatFile(file)
        );
      }
    }

    return sections.join("\n");
  }

  /**
 * Formats a single file.
 */
private formatFile(
  file: ContextFile
): string {
  const content = file.chunks
    .map(
      chunk =>
        `// Lines ${chunk.startLine}-${chunk.endLine}\n${chunk.content}`
    )
    .join("\n\n");

  return [
    `## ${file.relativePath}`,
    "",
    "```",
    content,
    "```",
    "",
  ].join("\n");
}
}

/**
 * Shared singleton.
 */
export const contextPromptFormatter =
  new ContextPromptFormatter();