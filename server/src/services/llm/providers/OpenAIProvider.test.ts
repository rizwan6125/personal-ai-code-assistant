import { describe, expect, it } from "vitest";

import type {
  ChatRequest,
  ProviderConfig,
} from "@personal-ai/shared";

import { OpenAIProvider } from "./OpenAIProvider";

describe("OpenAIProvider", () => {
  const config: ProviderConfig = {
    apiKey: "test-key",
    model: "gpt-4o-mini",
    baseUrl: "https://api.openai.com/v1",
  } as ProviderConfig;

  const request: ChatRequest = {
    messages: [
      {
        role: "user",
        content: "Hello",
      },
    ],
  };

  it("throws when API key is missing", () => {
    expect(() => {
      new OpenAIProvider({
        ...config,
        apiKey: "",
      });
    }).toThrow("Missing OpenAI API key.");
  });

  it("throws when model is missing", () => {
    expect(() => {
      new OpenAIProvider({
        ...config,
        model: "",
      });
    }).toThrow("Missing OpenAI model.");
  });

  it("maps completion response", async () => {
    const fakeClient = {
      chat: {
        completions: {
          create: async () => ({
            model: "gpt-4o-mini",

            choices: [
              {
                message: {
                  role: "assistant",
                  content: "Hello back!",
                },
              },
            ],

            usage: {
              prompt_tokens: 10,
              completion_tokens: 20,
              total_tokens: 30,
            },
          }),
        },
      },
    };

    const provider =
      new OpenAIProvider(
        config,
        fakeClient as never
      );

    const response =
      await provider.chat(request);

    expect(response.provider).toBe(
      "openai"
    );

    expect(response.model).toBe(
      "gpt-4o-mini"
    );

    expect(
      response.message.content
    ).toBe("Hello back!");

    expect(response.usage).toEqual({
      promptTokens: 10,
      completionTokens: 20,
      totalTokens: 30,
    });
  });

  it("throws when OpenAI returns empty content", async () => {
    const fakeClient = {
      chat: {
        completions: {
          create: async () => ({
            model: "gpt-4o-mini",

            choices: [
              {
                message: {
                  role: "assistant",
                  content: "",
                },
              },
            ],

            usage: undefined,
          }),
        },
      },
    };

    const provider =
      new OpenAIProvider(
        config,
        fakeClient as never
      );

    await expect(
      provider.chat(request)
    ).rejects.toThrow(
      "OpenAI returned an empty response."
    );
  });

  it("maps missing usage to zero", async () => {
    const fakeClient = {
      chat: {
        completions: {
          create: async () => ({
            model: "gpt-4o-mini",

            choices: [
              {
                message: {
                  role: "assistant",
                  content: "Hello",
                },
              },
            ],

            usage: undefined,
          }),
        },
      },
    };

    const provider =
      new OpenAIProvider(
        config,
        fakeClient as never
      );

    const response =
      await provider.chat(request);

    expect(response.usage).toEqual({
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0,
    });
  });
});