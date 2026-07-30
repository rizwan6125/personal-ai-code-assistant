import type {
  ChatRequest,
  ChatResponse,
  ProviderCapabilities,
  ProviderConfig,
  StreamChunk,
} from "@personal-ai/shared";

import type { LLMProvider } from "../services/llm/providers";

export class FakeStreamingProvider
  implements LLMProvider
{
  readonly name = "ollama" as const;

  readonly config: ProviderConfig = {} as ProviderConfig;

  readonly capabilities: ProviderCapabilities = {
    streaming: true,
  } as ProviderCapabilities;

  async chat(
    _request: ChatRequest
  ): Promise<ChatResponse> {
    return {
      message: {
        role: "assistant",
        content: "",
      },
      provider: "ollama",
      model: "fake-model",
    };
  }

  async *stream(
    _request: ChatRequest
  ): AsyncGenerator<StreamChunk> {
    yield {
      content: "Hello",
      done: false,
    };

    yield {
      content: " World",
      done: false,
    };

    yield {
      content: "",
      done: true,
    };
  }
}