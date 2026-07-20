import type {
  ChatRequest,
  ChatResponse,
  LLMProviderType,
  ProviderCapabilities,
  ProviderConfig,
  StreamChunk,
} from "@personal-ai/shared";

export interface LLMProvider {
  /**
   * Unique provider identifier.
   */
  readonly name: LLMProviderType;

  /**
   * Provider configuration.
   */
  readonly config: ProviderConfig;

  /**
   * Supported provider capabilities.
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