import type {
  AIContext,
  ChatRequest,
  ChatResponse,
  ChatServiceRequest,
  StreamChunk,
} from "@personal-ai/shared";

import { llmConfig } from "../../../config";

import {
  ContextBuilder,
  contextBuilder,
} from "../../context/ContextBuilder";

import { llmClient } from "../LLMClient";
import { LLMProviderFactory } from "../factory";
import { PromptBuilder } from "../prompt";
import type { LLMProvider } from "../providers";

export class ChatService {
  constructor(
    private readonly promptBuilder: PromptBuilder =
      new PromptBuilder(),

    private readonly contextService: ContextBuilder =
      contextBuilder,

    private readonly client = llmClient,

    private readonly providerFactory =
      LLMProviderFactory
  ) {}

  async chat(
    request: ChatServiceRequest
  ): Promise<ChatResponse> {
    this.validateRequest(request);

    const prompt =
      await this.buildChatPrompt(request);

    if (
      process.env.NODE_ENV ===
      "development"
    ) {
      console.debug(
        "Prompt Length:",
        prompt.length
      );
    }

    return this.executeLLMRequest(
      prompt
    );
  }

  async *stream(
    request: ChatServiceRequest
  ): AsyncGenerator<StreamChunk> {
    this.validateRequest(request);

    const prompt =
      await this.buildChatPrompt(request);

    const provider =
      this.getProvider();

    if (!provider.stream) {
      throw new Error(
        `${provider.name} does not support streaming.`
      );
    }

    const chatRequest: ChatRequest = {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    };

    yield* provider.stream(chatRequest);
  }

  /**
   * Builds the complete prompt
   * including repository context,
   * retrieved context and code context.
   */
  private async buildChatPrompt(
    request: ChatServiceRequest
  ): Promise<string> {
    const {
      repositorySummary,
      retrievedContext,
      codeContext,
    } =
      await this.contextService.build(
        request
      );

    return this.buildPrompt(
      request,
      repositorySummary,
      retrievedContext,
      codeContext
    );
  }

  /**
   * Validates an incoming request.
   */
  private validateRequest(
    request: ChatServiceRequest
  ): void {
    if (
      !request.projectPath?.trim()
    ) {
      throw new Error(
        "Project path is required."
      );
    }

    if (
      !request.messages ||
      request.messages.length === 0
    ) {
      throw new Error(
        "At least one message is required."
      );
    }

    const lastMessage =
      request.messages.at(-1);

    if (
      !lastMessage ||
      !lastMessage.content.trim()
    ) {
      throw new Error(
        "Last message cannot be empty."
      );
    }
  }

  /**
   * Builds the final prompt sent to the LLM.
   */
  private buildPrompt(
    request: ChatServiceRequest,
    context?: AIContext,
    retrievedContext?: string,
    codeContext?: string
  ): string {
    return this.promptBuilder.build({
      messages: request.messages,
      context,
      retrievedContext,
      codeContext,
      currentFile:
        request.currentFile,
    });
  }

  /**
   * Returns the configured provider.
   */
  private getProvider(): LLMProvider {
    return this.providerFactory.create(
      llmConfig.provider
    );
  }

  /**
   * Executes a chat request
   * through the injected client.
   */
  private executeLLMRequest(
    prompt: string
  ): Promise<ChatResponse> {
    const chatRequest: ChatRequest = {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    };

    return this.client.chat(
      chatRequest
    );
  }
}

/**
 * Shared singleton.
 */
export const chatService =
  new ChatService();