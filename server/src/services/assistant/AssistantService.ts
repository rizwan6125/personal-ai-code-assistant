import type {
  AssistantResponse,
  ChatResponse,
  ChatServiceRequest,
  StreamChunk,
} from "@personal-ai/shared";

import { agentService } from "../agent/AgentService";
import { ChatService } from "../llm";
import { toolService } from "../tools/ToolService";

import { assistantRequestParser } from "./AssistantRequestParser";
import {
  assistantIntentClassifier,
} from "./AssistantIntentClassifier";
import {
  assistantIntentRouter,
} from "./AssistantIntentRouter";

/**
 * Coordinates all assistant requests.
 */
export class AssistantService {
  private readonly chatService =
    new ChatService();

  /**
   * Handles assistant requests.
   */
  async handle(
    request: ChatServiceRequest
  ): Promise<AssistantResponse> {
    // ---------------------------------
    // 1. Agent
    // ---------------------------------

    const agentResponse =
      await agentService.execute(
        request
      );

    if (agentResponse) {
      return {
        kind: "agent",
        response: agentResponse,
      };
    }

    // ---------------------------------
    // 2. Parse Request
    // ---------------------------------

    const question =
      assistantRequestParser.getQuestion(
        request
      );

    const projectPath =
      assistantRequestParser.getProjectPath(
        request
      );

    // ---------------------------------
    // 3. Detect Intent
    // ---------------------------------

    const intent =
  assistantIntentClassifier.classify(
    question
  );

const aiResponse =
  await assistantIntentRouter.execute(
    intent,
    request
  );

if (aiResponse) {
  return aiResponse;
}

    // ---------------------------------
    // 4. IDE Tool
    // ---------------------------------

    const toolResponse =
      await toolService.execute(
        question,
        projectPath
      );

    if (toolResponse) {
      return {
        kind: "tool",
        response: toolResponse,
      };
    }

    // ---------------------------------
    // 5. Normal Chat
    // ---------------------------------

    const chatResponse: ChatResponse =
      await this.chatService.chat(
        request
      );

    return {
      kind: "chat",
      response: chatResponse,
    };
  }

  /**
   * Streaming requests are currently
   * handled by ChatService.
   */
  async *stream(
    request: ChatServiceRequest
  ): AsyncGenerator<StreamChunk> {
    yield* this.chatService.stream(
      request
    );
  }
}

/**
 * Shared singleton.
 */
export const assistantService =
  new AssistantService();