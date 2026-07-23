import type {
  ChatMessage,
  CurrentFileContext,
} from "@personal-ai/shared";

import type { PromptOptions } from "./PromptOptions";
import { ContextFormatter } from "./ContextFormatter";

export class PromptBuilder {
  private readonly formatter = new ContextFormatter();

  build(options: PromptOptions): string {
    const sections: string[] = [];

    // ==========================
    // System Instructions
    // ==========================
    if (options.includeInstructions !== false) {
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
    }

    // ==========================
    // Repository Context
    // ==========================
    if (options.context) {
      sections.push(
        this.formatter.format(options.context)
      );
    }

    // ==========================
    // Current Open File
    // ==========================
    if (options.currentFile) {
      sections.push(
        this.formatCurrentFile(
          options.currentFile
        )
      );
    }

    // ==========================
    // Conversation
    // ==========================
    sections.push(
      [
        "==============================",
        "CONVERSATION",
        "==============================",
        this.formatConversation(
          options.messages
        ),
      ].join("\n")
    );

    return sections.join("\n\n");
  }

  /**
   * Format the currently opened file.
   */
  private formatCurrentFile(
    file: CurrentFileContext
  ): string {
    return [
      "==============================",
      "CURRENTLY OPEN FILE",
      "==============================",
      `Path: ${file.path}`,
      "",
      "Content:",
      file.content,
    ].join("\n");
  }

  /**
   * Format the conversation into a prompt-friendly format.
   */
  private formatConversation(
    messages: ChatMessage[]
  ): string {
    return messages
      .map(({ role, content }) => {
        const speaker =
          role === "assistant"
            ? "Assistant"
            : "User";

        return `${speaker}:\n${content}`;
      })
      .join("\n\n");
  }
}