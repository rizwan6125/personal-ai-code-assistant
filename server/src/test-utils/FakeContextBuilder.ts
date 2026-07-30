import type {
  ChatServiceRequest,
} from "@personal-ai/shared";

export class FakeContextBuilder {
  public lastRequest?: ChatServiceRequest;

  async build(
    request: ChatServiceRequest
  ) {
    this.lastRequest = request;

    return {
      repositorySummary: undefined,
      retrievedContext: "retrieved context",
      codeContext: "code context",
    };
  }
}