import type { LLMProviderType } from "@personal-ai/shared";

import type { LLMProvider } from "../providers";
import {
  MockProvider,
  OpenAIProvider,
} from "../providers";

export class LLMFactory {
  /**
   * Cache provider instances.
   */
  private static readonly providers = new Map<
    LLMProviderType,
    LLMProvider
  >();

  /**
   * Returns a provider instance.
   * Creates it only once.
   */
  static create(provider: LLMProviderType): LLMProvider {
    const cached = this.providers.get(provider);

    if (cached) {
      return cached;
    }

    const instance = this.createProvider(provider);

    this.providers.set(provider, instance);

    return instance;
  }

  /**
   * Creates a new provider instance.
   */
  private static createProvider(
    provider: LLMProviderType
  ): LLMProvider {
    switch (provider) {
      case "mock":
        return new MockProvider();

      case "openai":
    return new OpenAIProvider();

      case "ollama":
        throw new Error("Ollama provider is not implemented yet.");

      case "lmstudio":
        throw new Error("LM Studio provider is not implemented yet.");

      case "openrouter":
        throw new Error("OpenRouter provider is not implemented yet.");

      default:
        throw new Error(`Unsupported provider: ${provider}`);
    }
  }
}