import type { PromptOptions } from "./PromptOptions";

export class PromptBuilder {
  build(options: PromptOptions): string {
    const sections: string[] = [];

    if (options.includeInstructions !== false) {
      sections.push(
        [
          "You are an AI software engineering assistant.",
          "Answer questions using the provided repository context.",
          "If the answer is not present in the context, clearly state that.",
        ].join("\n")
      );
    }

    if (options.context) {
      sections.push(
        [
          "Repository Context:",
          JSON.stringify(options.context, null, 2),
        ].join("\n\n")
      );
    }

    sections.push(
      [
        "User Question:",
        options.question,
      ].join("\n\n")
    );

    return sections.join("\n\n---\n\n");
  }
}