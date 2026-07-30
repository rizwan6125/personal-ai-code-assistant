import { describe, expect, it } from "vitest";

import { ChatService } from "../ChatService";
import { PromptBuilder } from "../../prompt";

import { FakeContextBuilder } from "../../../../test-utils/FakeContextBuilder";
import { FakeLLMClient } from "../../../../test-utils/FakeLLMClient";
import { FakeProviderFactory } from "../../../../test-utils/FakeProviderFactory";

describe("ChatService Stream", () => {
  it("streams provider chunks", async () => {
    const service = new ChatService(
      new PromptBuilder(),
      new FakeContextBuilder() as never,
      new FakeLLMClient({} as never) as never,
      new FakeProviderFactory() as never
    );

    const chunks: string[] = [];

    for await (const chunk of service.stream({
      projectPath: "/tmp/project",
      messages: [
        {
          role: "user",
          content: "hello",
        },
      ],
    })) {
      chunks.push(chunk.content);
    }

    expect(chunks).toEqual([
      "Hello",
      " World",
      "",
    ]);
  });

  it("validates request before streaming", async () => {
    const service = new ChatService(
      new PromptBuilder(),
      new FakeContextBuilder() as never,
      new FakeLLMClient({} as never) as never,
      new FakeProviderFactory() as never
    );

    await expect(async () => {
      for await (const _ of service.stream({
        projectPath: "",
        messages: [],
      })) {
      }
    }).rejects.toThrow(
      "Project path is required."
    );
  });
});