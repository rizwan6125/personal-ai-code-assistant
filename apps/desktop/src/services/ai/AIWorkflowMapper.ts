import type {
  AIWorkflowRequest,
} from "./types";

import type {
  ChatMessage,
  ChatServiceRequest,
} from "@personal-ai/shared";

export class AIWorkflowMapper {
  static toChatRequest(
    workflow: AIWorkflowRequest
  ): ChatServiceRequest {
    const message: ChatMessage = {
      role: "user",
      content: this.buildPrompt(workflow),
    };

    return {
      messages: [message],
    };
  }

  private static buildPrompt(
    workflow: AIWorkflowRequest
  ): string {
    const {
      workflow: type,
      request,
    } = workflow;

    const sections: string[] = [];

    if (request.filename) {
      sections.push(
        `File: ${request.filename}`
      );
    }

    if (request.language) {
      sections.push(
        `Language: ${request.language}`
      );
    }

    if (request.instruction) {
      sections.push(
        `Instruction:\n${request.instruction}`
      );
    }

    if (request.selection) {
      sections.push(
        `Selected Code:\n\n${request.selection}`
      );
    } else if (request.code) {
      sections.push(
        `Code:\n\n${request.code}`
      );
    }

    if (request.prompt) {
      sections.push(
        `Prompt:\n${request.prompt}`
      );
    }

    const body = sections.join("\n\n");

    switch (type) {
      case "explain":
        return `Explain the following code.\n\n${body}`;

      case "review":
        return `Review the following code and suggest improvements.\n\n${body}`;

      case "refactor":
        return `Refactor the following code.\n\n${body}`;

      case "generate":
        return `Generate code for the following request.\n\n${body}`;

      case "tests":
        return `Generate unit tests for the following code.\n\n${body}`;

      case "documentation":
        return `Generate documentation for the following code.\n\n${body}`;

      case "chat":
      default:
        return body;
    }
  }
}