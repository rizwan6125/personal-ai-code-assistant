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

interface OllamaStreamResponse {
  model: string;
  message?: {
    role: string;
    content: string;
  };
  done: boolean;
}

export class OllamaProvider
  implements LLMProvider
{
  /**
   * Provider identifier.
   */
  public readonly name: LLMProviderType =
    "ollama";

  /**
   * Provider capabilities.
   */
  public readonly capabilities: ProviderCapabilities =
    {
      streaming: true,
      vision: false,
      embeddings: false,
      functionCalling: false,
      jsonMode: false,
      localModel: true,
    };

  constructor(
    public readonly config: ProviderConfig,

    private readonly fetchFn: typeof fetch =
      fetch
  ) {}

  /**
   * Ollama endpoint.
   */
  private get endpoint(): string {
    return `${this.config.baseUrl}/api/chat`;
  }

  /**
   * Send a complete chat request.
   */
  async chat(
    request: ChatRequest
  ): Promise<ChatResponse> {
    const response =
      await this.createRequest(
        request,
        false
      );

    const result =
      (await response.json()) as OllamaChatResponse;

    return this.mapChatResponse(
      result
    );
  }

  /**
   * Stream response chunks.
   */
  async *stream(
    request: ChatRequest
  ): AsyncGenerator<StreamChunk> {
    const response =
      await this.createRequest(
        request,
        true
      );

    if (!response.body) {
      throw new Error(
        "Ollama returned an empty stream."
      );
    }

    const reader =
      response.body.getReader();

    const decoder =
      new TextDecoder();

    let buffer = "";

    while (true) {
      const { done, value } =
        await reader.read();

      if (done) {
        break;
      }

      buffer += decoder.decode(
        value,
        {
          stream: true,
        }
      );

      const lines =
        buffer.split("\n");

      buffer =
        lines.pop() ?? "";

      for (const line of lines) {
        if (!line.trim()) {
          continue;
        }

        const chunk =
          JSON.parse(
            line
          ) as OllamaStreamResponse;

        if (chunk.done) {
          return;
        }

        const content =
          chunk.message?.content ??
          "";

        if (!content) {
          continue;
        }

        yield {
          content,
          done: false,
        };
      }
    }

    yield {
      content: "",
      done: true,
    };
  }

  /**
   * Creates the HTTP request.
   */
  private async createRequest(
    request: ChatRequest,
    stream: boolean
  ): Promise<Response> {
    const response =
      await this.fetchFn(
        this.endpoint,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            model:
              this.config.model,

            messages:
              this.toOllamaMessages(
                request.messages
              ),

            stream,
          }),
        }
      );

    if (!response.ok) {
      throw new Error(
        `Ollama request failed (${response.status})`
      );
    }

    return response;
  }

  /**
   * Maps Ollama response
   * into our shared response.
   */
  private mapChatResponse(
    response: OllamaChatResponse
  ): ChatResponse {
    return {
      provider: "ollama",

      model: response.model,

      message: {
        role: "assistant",

        content:
          response.message.content,
      },

      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    };
  }

  /**
   * Converts shared messages
   * into Ollama format.
   */
  private toOllamaMessages(
    messages: ChatMessage[]
  ) {
    return messages.map(
      ({ role, content }) => ({
        role,
        content,
      })
    );
  }
}