import type {
  ChatRequest,
  ChatResponse,
  ProviderCapabilities,
  ProviderConfig,
} from "@personal-ai/shared";

import type { LLMProvider } from "./LLMProvider";

export class MockProvider implements LLMProvider {
  public readonly name = "Mock Provider";

  public readonly config: ProviderConfig = {
    provider: "mock",
    model: "mock-model",
  };

  public readonly capabilities: ProviderCapabilities = {
    streaming: false,
    vision: false,
    embeddings: false,
    functionCalling: false,
    jsonMode: false,
    localModel: true,
  };

  async chat(request: ChatRequest): Promise<ChatResponse> {
    const lastMessage = request.messages.at(-1);

    return {
      provider: "mock",
      model: this.config.model,
      message: {
        role: "assistant",
        content: [
          "🤖 Mock Provider Response",
          "",
          `You said: "${lastMessage?.content ?? ""}"`,
          "",
          "The LLM architecture is working correctly.",
        ].join("\n"),
      },
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    };
  }
}