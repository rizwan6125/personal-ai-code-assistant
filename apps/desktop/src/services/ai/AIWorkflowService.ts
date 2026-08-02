import { chatWithAI } from "../api";

import { AIWorkflowMapper } from "./AIWorkflowMapper";
import { AIResponseParser } from "./AIResponseParser";

import type {
  AIWorkflowRequest,
  AIWorkflowResponse,
} from "./types";

export class AIWorkflowService {
  /**
   * Executes an AI workflow.
   *
   * Flow:
   *
   * AIWorkflowRequest
   *        │
   *        ▼
   * AIWorkflowMapper
   *        │
   *        ▼
   * ChatServiceRequest
   *        │
   *        ▼
   * Backend (/chat)
   *        │
   *        ▼
   * ChatResponse
   *        │
   *        ▼
   * AIResponseParser
   *        │
   *        ▼
   * AIWorkflowResponse
   */
  async execute(
    workflow: AIWorkflowRequest
  ): Promise<AIWorkflowResponse> {
    const chatRequest =
      AIWorkflowMapper.toChatRequest(
        workflow
      );

    const chatResponse =
      await chatWithAI(chatRequest);

    return AIResponseParser.parse(
      chatResponse
    );
  }
}

export const aiWorkflowService =
  new AIWorkflowService();