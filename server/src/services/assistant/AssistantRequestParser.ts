import type { ChatServiceRequest } from "@personal-ai/shared";

/**
 * Extracts information from assistant requests.
 *
 * This isolates AssistantService from the
 * transport model used by ChatServiceRequest.
 */
export class AssistantRequestParser {
  /**
   * Returns the latest user question.
   */
  getQuestion(
    request: ChatServiceRequest
  ): string {
    for (
      let i =
        request.messages.length - 1;
      i >= 0;
      i--
    ) {
      const message =
        request.messages[i];

      if (message.role === "user") {
        return message.content.trim();
      }
    }

    return "";
  }

  /**
   * Returns the project root.
   *
   * Tool execution requires a project path.
   */
  getProjectPath(
    request: ChatServiceRequest
  ): string {
    if (
      !request.projectPath ||
      !request.projectPath.trim()
    ) {
      throw new Error(
        "Project path is required for tool execution."
      );
    }

    return request.projectPath;
  }
}

/**
 * Shared singleton.
 */
export const assistantRequestParser =
  new AssistantRequestParser();