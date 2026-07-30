import type {
  ChatRequest,
  ChatResponse,
  StreamChunk,
} from "@personal-ai/shared";

import { llmConfig } from "../../config";

import { LLMProviderFactory } from "./factory";
import type { LLMProvider } from "./providers";

/**
 * Shared client used by all
 * AI services.
 */
export class LLMClient {
  constructor(
    private readonly providerFactory: Pick<
      typeof LLMProviderFactory,
      "create"
    > = LLMProviderFactory,

    private readonly providerType =
      llmConfig.provider
  ) {}

  /**
   * Sends a request to the
   * configured LLM provider.
   */
  async chat(
    request: ChatRequest
  ): Promise<ChatResponse> {
    return this.getProvider().chat(
      request
    );
  }

  /**
   * Streams a response from the
   * configured LLM provider.
   */
  async *stream(
    request: ChatRequest
  ): AsyncGenerator<
    StreamChunk,
    void,
    unknown
  > {
    const provider =
      this.getProvider();

    if (!provider.stream) {
      throw new Error(
        `${provider.name} does not support streaming.`
      );
    }

    yield* provider.stream(
      request
    );
  }

  /**
   * Returns the configured
   * provider instance.
   */
  private getProvider(): LLMProvider {
    return this.providerFactory.create(
      this.providerType
    );
  }
}

/**
 * Shared singleton instance.
 */
export const llmClient =
  new LLMClient();