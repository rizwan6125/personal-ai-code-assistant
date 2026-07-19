import OpenAI from "openai";

import type {
  ChatMessage,
  ChatRequest,
  ChatResponse,
  ProviderCapabilities,
  ProviderConfig,
} from "@personal-ai/shared";

import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

import { llmConfig } from "../../../config";
import type { LLMProvider } from "./LLMProvider";

export class OpenAIProvider implements LLMProvider {
  public readonly name = "OpenAI";

  public readonly config: ProviderConfig = llmConfig;

  public readonly capabilities: ProviderCapabilities = {
    streaming: true,
    vision: true,
    embeddings: true,
    functionCalling: true,
    jsonMode: true,
    localModel: false,
  };

  private readonly client: OpenAI;

  constructor() {
    if (!this.config.apiKey) {
      throw new Error("Missing OpenAI API key.");
    }

    this.client = new OpenAI({
      apiKey: this.config.apiKey,
      baseURL: this.config.baseUrl,
      timeout: this.config.timeout,
    });
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    const completion = await this.client.chat.completions.create({
      model: this.config.model,
      messages: this.toOpenAIMessages(request.messages),
      temperature: request.temperature,
      max_tokens: request.maxTokens,
    });

    const message = completion.choices[0]?.message;

    if (!message?.content) {
      throw new Error("OpenAI returned an empty response.");
    }

    return {
      provider: "openai",
      model: completion.model,
      message: {
        role: "assistant",
        content: message.content,
      },
      usage: {
        promptTokens: completion.usage?.prompt_tokens,
        completionTokens: completion.usage?.completion_tokens,
        totalTokens: completion.usage?.total_tokens,
      },
    };
  }

  /**
   * Converts our internal chat messages
   * into OpenAI SDK messages.
   */
  private toOpenAIMessages(
  messages: ChatMessage[]
): ChatCompletionMessageParam[] {
  return messages.map((message) => {
    switch (message.role) {
      case "system":
        return {
          role: "system",
          content: message.content,
        };

      case "user":
        return {
          role: "user",
          content: message.content,
        };

      case "assistant":
        return {
          role: "assistant",
          content: message.content,
        };

      default:
        throw new Error(
          `Unsupported chat role: ${message.role}`
        );
    }
  });
}       
}