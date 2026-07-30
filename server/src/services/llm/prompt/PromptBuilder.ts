import type {
  ChatMessage,
  CurrentFileContext,
} from "@personal-ai/shared";

import type { PromptOptions } from "./PromptOptions";
import { ContextFormatter } from "./ContextFormatter";

export class PromptBuilder {
  private readonly formatter =
    new ContextFormatter();

  build(
    options: PromptOptions
  ): string {
    const sections: string[] = [];

    // ==========================
    // SYSTEM
    // ==========================
    if (
      options.includeInstructions !==
      false
    ) {
      sections.push(
        [
          "==============================",
          "SYSTEM",
          "==============================",

          "You are an expert software engineer working INSIDE an existing software project.",

          "",
          "PRIMARY OBJECTIVE",
          "- Help the developer understand and improve the existing codebase.",
          "- The repository is the source of truth.",

          "",
          "RULES",
          "- Never invent files, classes, hooks, services, APIs, libraries or architectures.",
          "- Never claim code exists unless it appears in the supplied context.",
          "- If information is missing, explicitly say so.",
          "- Do not hallucinate.",

          "",
          "WHEN IMPROVING CODE",
          "- Preserve the existing architecture.",
          "- Suggest incremental improvements.",
          "- Do NOT redesign the application unless explicitly requested.",
          "- Reuse existing patterns already found in the repository.",
          "- Prefer improving existing functions over creating new systems.",

          "",
          "WHEN ANSWERING",
          "- The CURRENTLY OPEN FILE has highest priority.",
          "- Then use CODE INTELLIGENCE context when available.",
          "- Then use the conversation.",
          "- Then use retrieved code context.",
          "- Finally use the repository summary.",
          "- Use general software engineering knowledge only when it does not contradict the supplied repository.",

          "",
          "If the repository and your general knowledge conflict, ALWAYS trust the repository.",
        ].join("\n")
      );
    }

    // ==========================
    // CURRENT FILE
    // ==========================
    if (options.currentFile) {
      sections.push(
        this.formatCurrentFile(
          options.currentFile
        )
      );
    }

    // ==========================
    // CODE INTELLIGENCE
    // ==========================
    if (
      options.codeContext?.trim()
    ) {
      sections.push(
        [
          "==============================",
          "CODE INTELLIGENCE CONTEXT",
          "==============================",
          "",
          "The following declaration was extracted directly from the project's source code.",
          "Treat it as the authoritative implementation of the requested symbol.",
          "",
          options.codeContext,
        ].join("\n")
      );
    }

    // ==========================
// REPOSITORY INTELLIGENCE
// ==========================
if (
  options.repositoryContext?.trim()
) {
  sections.push(
    [
      "==============================",
      "REPOSITORY INTELLIGENCE",
      "==============================",
      "",
      "The following architectural information was generated from repository analysis.",
      "Use it to understand project structure, dependencies and high-level design.",
      "",
      options.repositoryContext,
    ].join("\n")
  );
}

    // ==========================
    // CONVERSATION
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

    // ==========================
    // RETRIEVED CODE CONTEXT
    // ==========================
    if (
      options.retrievedContext?.trim()
    ) {
      sections.push(
        [
          "==============================",
          "RETRIEVED CODE CONTEXT",
          "==============================",
          "",
          "The following files were retrieved because they are relevant to the user's question.",
          "Use them only as supporting context.",
          "",
          options.retrievedContext,
        ].join("\n")
      );
    }

    // ==========================
    // REPOSITORY SUMMARY
    // ==========================
    if (options.context) {
      sections.push(
        this.formatter.format(
          options.context
        )
      );
    }

    return sections.join("\n\n");
  }

  private formatCurrentFile(
    file: CurrentFileContext
  ): string {
    return [
      "==============================",
      "CURRENTLY OPEN FILE",
      "==============================",
      `Path: ${file.path}`,
      "",
      "The following file is currently open in the editor.",
      "This file should be considered the PRIMARY context unless the user explicitly requests another file.",
      "",
      "Content:",
      file.content,
    ].join("\n");
  }

  private formatConversation(
    messages: ChatMessage[]
  ): string {
    return messages
      .map(
        ({
          role,
          content,
        }) => {
          const speaker =
            role === "assistant"
              ? "Assistant"
              : "User";

          return `${speaker}:\n${content}`;
        }
      )
      .join("\n\n");
  }
}