import type { LLMProviderType } from "@personal-ai/shared";

import type { LLMProvider } from "../providers";
import {
  MockProvider,
  OpenAIProvider,
  OllamaProvider,
} from "../providers";

import { ProviderRegistry } from "../registry";

/**
 * Factory responsible for creating and caching
 * LLM provider instances.
 */
export class LLMProviderFactory {
  /**
   * Cached provider instances.
   */
  private static readonly providers = new Map<
    LLMProviderType,
    LLMProvider
  >();

  /**
   * Returns a cached provider instance.
   * Creates it if it doesn't already exist.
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
        return new OpenAIProvider(
          ProviderRegistry.get(provider)
        );

      case "ollama":
    return new OllamaProvider(
      ProviderRegistry.get(provider)
    );

      case "lmstudio":
        throw new Error(
          "LM Studio provider is not implemented yet."
        );

      case "openrouter":
        throw new Error(
          "OpenRouter provider is not implemented yet."
        );

      default:
        throw new Error(
          `Unsupported provider: ${provider}`
        );
    }
  }
}