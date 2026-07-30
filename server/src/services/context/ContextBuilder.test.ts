import { describe, expect, it } from "vitest";

import { ContextBuilder } from "./ContextBuilder";

describe("ContextBuilder", () => {
  it("returns empty object when no messages exist", async () => {
    const builder = new ContextBuilder();

    const result = await builder.build({
      projectPath: "/tmp/project",
      messages: [],
    });

    expect(result).toEqual({});
  });
});

it("does not build code context when project path is missing", async () => {
  const fakeIntent = {
    classify: () => "SEARCH",
  };

  const fakeCodeIntent = {
    classify: () => "NONE",
  };

  const fakeStrategy = {
    build: async () => ({
      retrievedContext: "retrieved",
    }),
  };

  const fakeFactory = {
    get: () => fakeStrategy,
  };

  const fakeRouter = {
    handle: async () => "code",
  };

  const builder = new ContextBuilder(
    fakeIntent as never,
    fakeCodeIntent as never,
    fakeFactory as never,
    fakeRouter as never
  );

  const result = await builder.build({
    messages: [
      {
        role: "user",
        content: "hello",
      },
    ],
  });

  expect(result.codeContext).toBeUndefined();
  expect(result.retrievedContext).toBe("retrieved");
});

it("builds code context when code intent exists", async () => {
  let called = false;

  const fakeIntent = {
    classify: () => "SEARCH",
  };

  const fakeCodeIntent = {
    classify: () => "DEFINITION",
  };

  const fakeStrategy = {
    build: async () => ({}),
  };

  const fakeFactory = {
    get: () => fakeStrategy,
  };

  const fakeRouter = {
    handle: async () => {
      called = true;
      return "definition";
    },
  };

  const builder = new ContextBuilder(
    fakeIntent as never,
    fakeCodeIntent as never,
    fakeFactory as never,
    fakeRouter as never
  );

  const result = await builder.build({
    projectPath: "/tmp/project",
    messages: [
      {
        role: "user",
        content: "find App",
      },
    ],
  });

  expect(called).toBe(true);
  expect(result.codeContext).toBe("definition");
});