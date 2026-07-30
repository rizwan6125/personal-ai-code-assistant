import { describe, expect, it } from "vitest";

import type {
  ChatRequest,
  ProviderConfig,
} from "@personal-ai/shared";

import { OllamaProvider } from "./OllamaProvider";

describe("OllamaProvider", () => {
  const config: ProviderConfig = {
    baseUrl: "http://localhost:11434",
    model: "deepseek",
  } as ProviderConfig;

  const request: ChatRequest = {
    messages: [
      {
        role: "user",
        content: "Hello",
      },
    ],
  };

  it("maps chat responses", async () => {
    const fakeFetch: typeof fetch =
      async () =>
        new Response(
          JSON.stringify({
            model: "deepseek",
            message: {
              role: "assistant",
              content: "Hi!",
            },
          }),
          {
            status: 200,
          }
        );

    const provider =
      new OllamaProvider(
        config,
        fakeFetch
      );

    const response =
      await provider.chat(request);

    expect(
      response.message.content
    ).toBe("Hi!");

    expect(response.provider).toBe(
      "ollama"
    );

    expect(response.model).toBe(
      "deepseek"
    );
  });

  it("throws on HTTP errors", async () => {
    const fakeFetch: typeof fetch =
      async () =>
        new Response("", {
          status: 500,
        });

    const provider =
      new OllamaProvider(
        config,
        fakeFetch
      );

    await expect(
      provider.chat(request)
    ).rejects.toThrow(
      "Ollama request failed (500)"
    );
  });

  it("throws when stream body is missing", async () => {
    const fakeFetch: typeof fetch =
      async () =>
        new Response(null);

    const provider =
      new OllamaProvider(
        config,
        fakeFetch
      );

    await expect(async () => {
      for await (const _ of provider.stream(
        request
      )) {
      }
    }).rejects.toThrow(
      "Ollama returned an empty stream."
    );
  });
});