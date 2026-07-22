import type { AIContext, ContextFile } from "@personal-ai/shared";

export class ContextFormatter {
  format(context: AIContext): string {
    const sections: string[] = [];

    sections.push(
      [
        "==============================",
        "PROJECT",
        "==============================",
        `Name: ${context.projectName}`,
        `Path: ${context.projectPath}`,
        `Files: ${context.totalFiles}`,
      ].join("\n")
    );

    for (const file of context.files) {
      sections.push(this.formatFile(file));
    }

    return sections.join("\n\n");
  }

  private formatFile(file: ContextFile): string {
    const code = file.chunks
      .map((chunk) => chunk.content)
      .join("\n");

    return [
      "------------------------------",
      `File: ${file.relativePath}`,
      `Language: ${file.language}`,
      "",
      code,
    ].join("\n");
  }
}