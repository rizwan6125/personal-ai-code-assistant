import { describe, expect, it } from "vitest";

import {
  assistantMessage,
  createRequest,
  userMessage,
} from "../../test/helpers/chat";

import { assistantRequestParser } from "./AssistantRequestParser";

describe("AssistantRequestParser", () => {
  it("returns the latest user message", () => {
    const request = createRequest([
      userMessage("First question"),
      assistantMessage("Answer"),
      userMessage("Final question"),
    ]);

    expect(
      assistantRequestParser.getQuestion(request)
    ).toBe("Final question");
  });

  it("returns empty string when no user messages exist", () => {
    const request = createRequest([
      assistantMessage("Hello"),
    ]);

    expect(
      assistantRequestParser.getQuestion(request)
    ).toBe("");
  });

  it("returns the project path", () => {
    const request = createRequest([], {
      projectPath: "/workspace/project",
    });

    expect(
      assistantRequestParser.getProjectPath(request)
    ).toBe("/workspace/project");
  });

  it("throws when project path is missing", () => {
    const request = createRequest([], {
      projectPath: undefined,
    });

    expect(() =>
      assistantRequestParser.getProjectPath(request)
    ).toThrow(
      "Project path is required for tool execution."
    );
  });

  it("throws when project path is blank", () => {
    const request = createRequest([], {
      projectPath: "   ",
    });

    expect(() =>
      assistantRequestParser.getProjectPath(request)
    ).toThrow(
      "Project path is required for tool execution."
    );
  });

  it("trims the returned question", () => {
    const request = createRequest([
      userMessage("   Review auth module   "),
    ]);

    expect(
      assistantRequestParser.getQuestion(request)
    ).toBe("Review auth module");
  });

  it("returns the latest user message even after assistant replies", () => {
    const request = createRequest([
      userMessage("Question 1"),
      assistantMessage("Answer 1"),
      assistantMessage("Answer 2"),
      userMessage("Question 2"),
    ]);

    expect(
      assistantRequestParser.getQuestion(request)
    ).toBe("Question 2");
  });

  it("returns empty string when there are no messages", () => {
    const request = createRequest([]);

    expect(
      assistantRequestParser.getQuestion(request)
    ).toBe("");
  });

  it("ignores system and tool messages", () => {
    const request = createRequest([
      {
        role: "system",
        content: "System prompt",
      },
      {
        role: "tool",
        content: "Tool output",
      },
      userMessage("Actual user question"),
    ]);

    expect(
      assistantRequestParser.getQuestion(request)
    ).toBe("Actual user question");
  });
});