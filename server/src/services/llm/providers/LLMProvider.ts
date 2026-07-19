import type {
  ChatRequest,
  ChatResponse,
  ProviderCapabilities,
  ProviderConfig,
  StreamChunk,
} from "@personal-ai/shared";

export interface LLMProvider {
  /**
   * Unique provider name.
   */
  readonly name: string;

  /**
   * Provider configuration.
   */
  readonly config: ProviderConfig;

  /**
   * Supported provider features.
   */
  readonly capabilities: ProviderCapabilities;

  /**
   * Send a chat request and receive a complete response.
   */
  chat(request: ChatRequest): Promise<ChatResponse>;

  /**
   * Optional streaming implementation.
   */
  stream?(
    request: ChatRequest
  ): AsyncGenerator<StreamChunk, void, unknown>;
}