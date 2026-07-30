import OpenAI from "openai";

import type {
  ChatMessage,
  ChatRequest,
  ChatResponse,
  LLMProviderType,
  ProviderCapabilities,
  ProviderConfig,
} from "@personal-ai/shared";

import type {
  ChatCompletion,
  ChatCompletionMessageParam,
} from "openai/resources/chat/completions";

import type { LLMProvider } from "./LLMProvider";

export class OpenAIProvider
  implements LLMProvider
{
  /**
   * Unique provider identifier.
   */
  public readonly name: LLMProviderType =
    "openai";

  /**
   * Provider configuration.
   */
  public readonly config: ProviderConfig;

  /**
   * Provider capabilities.
   */
  public readonly capabilities: ProviderCapabilities =
    {
      streaming: true,
      vision: true,
      embeddings: true,
      functionCalling: true,
      jsonMode: true,
      localModel: false,
    };

  /**
   * OpenAI SDK client.
   */
  private readonly client: OpenAI;

  constructor(
    config: ProviderConfig,
    client?: OpenAI
  ) {
    this.validateConfig(config);

    this.config = config;

    this.client =
      client ??
      new OpenAI({
        apiKey: config.apiKey,
        baseURL: config.baseUrl,
        timeout: config.timeout,
      });
  }

  /**
   * Send a chat request.
   */
  async chat(
    request: ChatRequest
  ): Promise<ChatResponse> {
    const completion =
      await this.client.chat.completions.create(
        {
          model: this.config.model,
          messages:
            this.toOpenAIMessages(
              request.messages
            ),
          temperature:
            request.temperature,
          max_tokens:
            request.maxTokens,
        }
      );

    return this.mapChatResponse(
      completion
    );
  }

  /**
   * Validates provider configuration.
   */
  private validateConfig(
    config: ProviderConfig
  ): void {
    if (!config.apiKey) {
      throw new Error(
        "Missing OpenAI API key."
      );
    }

    if (!config.model) {
      throw new Error(
        "Missing OpenAI model."
      );
    }
  }

  /**
   * Maps OpenAI completion into the
   * shared response model.
   */
  private mapChatResponse(
    completion: ChatCompletion
  ): ChatResponse {
    const message =
      completion.choices[0]?.message;

    if (!message?.content) {
      throw new Error(
        "OpenAI returned an empty response."
      );
    }

    return {
      provider: this.name,

      model: completion.model,

      message: {
        role: "assistant",
        content: message.content,
      },

      usage: this.toUsage(
        completion.usage
      ),
    };
  }

  /**
   * Converts internal messages into
   * OpenAI SDK format.
   */
  private toOpenAIMessages(
    messages: ChatMessage[]
  ): ChatCompletionMessageParam[] {
    return messages.map(
      ({ role, content }) => {
        switch (role) {
          case "system":
            return {
              role: "system",
              content,
            };

          case "user":
            return {
              role: "user",
              content,
            };

          case "assistant":
            return {
              role: "assistant",
              content,
            };

          default:
            throw new Error(
              `Unsupported chat role: ${role}`
            );
        }
      }
    );
  }

  /**
   * Maps OpenAI usage statistics into
   * the shared usage model.
   */
  private toUsage(
    usage:
      | OpenAI.Completions.CompletionUsage
      | undefined
  ) {
    return {
      promptTokens:
        usage?.prompt_tokens ?? 0,

      completionTokens:
        usage?.completion_tokens ?? 0,

      totalTokens:
        usage?.total_tokens ?? 0,
    };
  }
}