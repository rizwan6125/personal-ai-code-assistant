import type {
  LLMProviderType,
  ProviderConfig,
} from "@personal-ai/shared";

import { llmConfig } from "../../../config";

/**
 * Central registry for provider configurations.
 */
export class ProviderRegistry {
  /**
   * Returns the configuration for a provider.
   */
  static get(provider: LLMProviderType): ProviderConfig {
    return {
      ...llmConfig,
      provider,
    };
  }
}