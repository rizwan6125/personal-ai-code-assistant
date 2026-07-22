import type {
  ChatMessage,
  ChatRequest,
  ChatResponse,
  LLMProviderType,
  ProviderCapabilities,
  ProviderConfig,
  StreamChunk,
} from "@personal-ai/shared";

import type { LLMProvider } from "./LLMProvider";

interface OllamaChatResponse {
  model: string;
  message: {
    role: string;
    content: string;
  };
}

export class OllamaProvider implements LLMProvider {
  /**
   * Provider identifier.
   */
  public readonly name: LLMProviderType = "ollama";

  /**
   * Provider capabilities.
   */
  public readonly capabilities: ProviderCapabilities = {
    streaming: false,
    vision: false,
    embeddings: false,
    functionCalling: false,
    jsonMode: false,
    localModel: true,
  };

  constructor(
    public readonly config: ProviderConfig
  ) {}

  /**
   * Send a chat request to Ollama.
   */
  async chat(
    request: ChatRequest
  ): Promise<ChatResponse> {
    const response = await fetch(
      `${this.config.baseUrl}/api/chat`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: this.toOllamaMessages(
            request.messages
          ),
          stream: false,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        `Ollama request failed (${response.status})`
      );
    }

    const result =
      (await response.json()) as OllamaChatResponse;

    return {
      provider: "ollama",
      model: result.model,
      message: {
        role: "assistant",
        content: result.message.content,
      },
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    };
  }

  /**
   * Streaming will be implemented later.
   */
  async *stream(
    _request: ChatRequest
  ): AsyncGenerator<StreamChunk> {
    throw new Error(
      "Streaming is not implemented yet."
    );
  }

  /**
   * Convert our internal messages
   * to Ollama format.
   */
  private toOllamaMessages(
    messages: ChatMessage[]
  ) {
    return messages.map((message) => ({
      role: message.role,
      content: message.content,
    }));
  }
}