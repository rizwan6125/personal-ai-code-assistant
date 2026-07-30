import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";

import { createAssistantRouter } from "./chat";
import { assistantService } from "../services/assistant/AssistantService";

type AssistantApi = Pick<
  typeof assistantService,
  "handle" | "stream"
>;

describe("Chat Route Integration", () => {
  it("returns assistant response", async () => {
    const fakeAssistant: AssistantApi = {
      handle: async () => ({
        kind: "chat",
        response: {
          message: {
            role: "assistant",
            content: "Hello from AI",
          },
          provider: "ollama",
          model: "deepseek-coder",
          usage: {
            promptTokens: 0,
            completionTokens: 0,
            totalTokens: 0,
          },
        },
      }),

      async *stream() {
        yield {
          content: "Hello",
          done: false,
        };

        yield {
          content: "",
          done: true,
        };
      },
    };

    const app = express();

    app.use(express.json());

    app.use(
      "/chat",
      createAssistantRouter(fakeAssistant)
    );

    const response = await request(app)
      .post("/chat")
      .send({
        messages: [
          {
            role: "user",
            content: "Hello",
          },
        ],
      });

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      kind: "chat",
      response: {
        message: {
          role: "assistant",
          content: "Hello from AI",
        },
        provider: "ollama",
        model: "deepseek-coder",
        usage: {
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0,
        },
      },
    });
  });

  it("returns 400 when assistant throws validation error", async () => {
    const fakeAssistant: AssistantApi = {
      handle: async () => {
        throw new Error(
          "Project path is required"
        );
      },

      async *stream() {
        yield {
          content: "",
          done: true,
        };
      },
    };

    const app = express();

    app.use(express.json());

    app.use(
      "/chat",
      createAssistantRouter(fakeAssistant)
    );

    const response = await request(app)
      .post("/chat")
      .send({
        messages: [],
      });

    expect(response.status).toBe(400);

    expect(response.body).toEqual({
      message: "Project path is required",
    });
  });
});

it("streams assistant response", async () => {
  const fakeAssistant: AssistantApi = {
    handle: async () => {
      throw new Error(
        "handle() should not be called"
      );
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

  const app = express();

  app.use(express.json());

  app.use(
    "/chat",
    createAssistantRouter(fakeAssistant)
  );

  const response = await request(app)
    .post("/chat")
    .send({
      stream: true,
      messages: [
        {
          role: "user",
          content: "Hello",
        },
      ],
    });

  expect(response.status).toBe(200);

  expect(
    response.headers["content-type"]
  ).toContain("text/event-stream");

  expect(response.text).toContain(
    '"content":"Hello"'
  );

  expect(response.text).toContain(
    '"content":" World"'
  );

  expect(response.text).toContain(
    '"done":true'
  );
});

it("streams error event when assistant stream fails", async () => {
  const fakeAssistant: AssistantApi = {
    handle: async () => {
      throw new Error(
        "handle() should not be called"
      );
    },

    async *stream() {
      throw new Error(
        "Streaming failed"
      );

      yield {
        content: "",
        done: true,
      };
    },
  };

  const app = express();

  app.use(express.json());

  app.use(
    "/chat",
    createAssistantRouter(fakeAssistant)
  );

  const response = await request(app)
    .post("/chat")
    .send({
      stream: true,
      messages: [
        {
          role: "user",
          content: "Hello",
        },
      ],
    });

  expect(response.status).toBe(200);

  expect(
    response.headers["content-type"]
  ).toContain("text/event-stream");

  expect(response.text).toContain(
    "event: error"
  );

  expect(response.text).toContain(
    '"message":"Streaming failed"'
  );
});