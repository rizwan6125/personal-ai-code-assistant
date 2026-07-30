import { describe, expect, it } from "vitest";

import type {
  ChatResponse,
  ChatServiceRequest,
} from "@personal-ai/shared";

import { ChatService } from "../ChatService";
import { FakeContextBuilder } from "../../../../test-utils/FakeContextBuilder";
import { FakeLLMClient } from "../../../../test-utils/FakeLLMClient";
import { PromptBuilder } from "../../prompt";

describe("ChatService Behaviour", () => {
  it("builds a prompt and sends it to the LLM", async () => {
    const response: ChatResponse = {
      message: {
        role: "assistant",
        content: "Hello from AI",
      },
      provider: "ollama",
      model: "test-model",
    };

    const fakeContext = new FakeContextBuilder();
    const fakeClient = new FakeLLMClient(response);

    const service = new ChatService(
      new PromptBuilder(),
      fakeContext as never,
      fakeClient as never,
      {
        create: () => {
          throw new Error("Not used");
        },
      } as never
    );

    const request: ChatServiceRequest = {
      projectPath: "/tmp/project",
      messages: [
        {
          role: "user",
          content: "Explain this project",
        },
      ],
    };

    const result = await service.chat(request);

    expect(result).toEqual(response);

    expect(fakeContext.lastRequest).toEqual(request);

    expect(fakeClient.lastRequest).toBeDefined();

    expect(
      fakeClient.lastRequest!.messages[0].content
    ).toContain("Explain this project");

    expect(
      fakeClient.lastRequest!.messages[0].content
    ).toContain("RETRIEVED CODE CONTEXT");

    expect(
      fakeClient.lastRequest!.messages[0].content
    ).toContain("CODE INTELLIGENCE CONTEXT");
  });
});