import type {
  ChatRequest,
  ChatResponse,
  LLMProviderType,
  ProviderCapabilities,
  ProviderConfig,
  StreamChunk,
} from "@personal-ai/shared";

import type { LLMProvider } from "./LLMProvider";

export class OllamaProvider implements LLMProvider {
  public readonly name: LLMProviderType = "ollama";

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

  async chat(
    request: ChatRequest
  ): Promise<ChatResponse> {
    throw new Error("Not implemented.");
  }

  async *stream(
    request: ChatRequest
  ): AsyncGenerator<StreamChunk> {
    throw new Error("Streaming not implemented.");
  }
}