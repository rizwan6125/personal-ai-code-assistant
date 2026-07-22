import type { PromptOptions } from "./PromptOptions";

import { ContextFormatter } from "./ContextFormatter";

export class PromptBuilder {
  private readonly formatter = new ContextFormatter();

  build(options: PromptOptions): string {
    const sections: string[] = [];

    sections.push(
      [
        "==============================",
        "SYSTEM",
        "==============================",
        "You are an expert software engineering assistant.",
        "Answer ONLY using the supplied repository context.",
        "If the answer cannot be determined from the provided context, clearly state that.",
        "Do not make assumptions or invent information.",
      ].join("\n")
    );

    if (options.context) {
      sections.push(
        this.formatter.format(options.context)
      );
    }

    sections.push(
      [
        "==============================",
        "QUESTION",
        "==============================",
        options.question,
      ].join("\n")
    );

    return sections.join("\n\n");
  }
}