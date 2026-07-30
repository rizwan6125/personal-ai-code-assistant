import type { ChatRequest } from "@personal-ai/shared";

import { llmClient } from "../llm/LLMClient";

import { diffFormatter } from "../patch/DiffFormatter";

import { editPlanner } from "../agent/EditPlanner";
import { editResponseParser } from "../agent/EditResponseParser";

import { editPromptBuilder } from "./EditPromptBuilder";
import type { EditRequest } from "./EditRequest";
import type { EditResult } from "./EditResult";

/**
 * Executes AI-powered code edits.
 */
export class EditService {
  private readonly promptBuilder =
    editPromptBuilder;

  /**
   * Generates validated patches
   * from a natural language instruction.
   */
  async edit(
    request: EditRequest
  ): Promise<EditResult> {
    this.validateRequest(
      request
    );

    const prompt =
      this.promptBuilder.build(
        request
      );

    const response =
      await llmClient.chat({
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      } satisfies ChatRequest);

    const operations =
      editResponseParser.parse(
        response.message.content
      );

    const patches =
      editPlanner.plan(
        operations
      );

    const preview =
      patches
        .map((patch) =>
          diffFormatter.format(
            patch
          )
        )
        .join("\n\n");

    return {
      patches,
      preview,
      valid: true,
    };
  }

  /**
   * Validates the request.
   */
  private validateRequest(
    request: EditRequest
  ): void {
    if (
      !request.projectPath.trim()
    ) {
      throw new Error(
        "Project path is required."
      );
    }

    if (!request.file.trim()) {
      throw new Error(
        "File is required."
      );
    }

    if (!request.content.trim()) {
      throw new Error(
        "File content is required."
      );
    }

    if (
      !request.instruction.trim()
    ) {
      throw new Error(
        "Instruction is required."
      );
    }
  }
}

/**
 * Shared singleton.
 */
export const editService =
  new EditService();