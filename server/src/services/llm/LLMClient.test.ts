import { describe, expect, it } from "vitest";

import type {
  ChatRequest,
  ChatResponse,
} from "@personal-ai/shared";

import { LLMClient } from "./LLMClient";

describe("LLMClient", () => {
  const request: ChatRequest = {
    messages: [
      {
        role: "user",
        content: "Hello",
      },
    ],
  };

  it("sends chat requests to the provider", async () => {
    const response: ChatResponse = {
      message: {
        role: "assistant",
        content: "Hi!",
      },
      provider: "ollama",
      model: "test-model",
    };

    let receivedRequest: ChatRequest | undefined;

    const fakeProvider = {
      name: "ollama",
      config: {} as never,
      capabilities: {} as never,

      chat: async (req: ChatRequest) => {
        receivedRequest = req;
        return response;
      },
    };

    const client = new LLMClient(
      {
        create: () => fakeProvider,
      } as never,
      "ollama"
    );

    const result =
      await client.chat(request);

    expect(result).toEqual(response);
    expect(receivedRequest).toEqual(request);
  });

  it("streams provider responses", async () => {
    const fakeProvider = {
      name: "ollama",
      config: {} as never,
      capabilities: {} as never,

      chat: async () => {
        throw new Error("unused");
      },

      async *stream() {
        yield {
          content: "Hello",
          done: false,
        };

        yield {
          content: " World",
          done: false,
        };

        yield {
          content: "",
          done: true,
        };
      },
    };

    const client = new LLMClient(
      {
        create: () => fakeProvider,
      } as never,
      "ollama"
    );

    const chunks: string[] = [];

    for await (const chunk of client.stream(request)) {
      chunks.push(chunk.content);
    }

    expect(chunks).toEqual([
      "Hello",
      " World",
      "",
    ]);
  });

  it("throws when streaming is unsupported", async () => {
    const fakeProvider = {
      name: "ollama",
      config: {} as never,
      capabilities: {} as never,

      chat: async () => ({
        message: {
          role: "assistant",
          content: "",
        },
        provider: "ollama",
        model: "test",
      }),
    };

    const client = new LLMClient(
      {
        create: () => fakeProvider,
      } as never,
      "ollama"
    );

    await expect(async () => {
      for await (const _ of client.stream(request)) {
      }
    }).rejects.toThrow(
      "does not support streaming"
    );
  });

  it("creates the configured provider", async () => {
    let providerType: string | undefined;

    const client = new LLMClient(
      {
        create: (type: string) => {
          providerType = type;

          return {
            name: "ollama",
            config: {} as never,
            capabilities: {} as never,

            chat: async () => ({
              message: {
                role: "assistant",
                content: "",
              },
              provider: "ollama",
              model: "test",
            }),
          };
        },
      } as never,
      "ollama"
    );

    await client.chat(request);

    expect(providerType).toBe("ollama");
  });
});