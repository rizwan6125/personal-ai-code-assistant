import type {
  ChatRequest,
  ChatResponse,
} from "@personal-ai/shared";

export class FakeLLMClient {
  public lastRequest?: ChatRequest;

  constructor(
    private readonly response: ChatResponse
  ) {}

  async chat(
    request: ChatRequest
  ): Promise<ChatResponse> {
    this.lastRequest = request;
    return this.response;
  }
}