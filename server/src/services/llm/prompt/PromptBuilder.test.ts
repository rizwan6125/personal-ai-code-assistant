import { describe, expect, it } from "vitest";

import type {
  AIContext,
  ChatMessage,
  CurrentFileContext,
} from "@personal-ai/shared";

import { PromptBuilder } from "./PromptBuilder";

const builder = new PromptBuilder();

function createMessages(): ChatMessage[] {
  return [
    {
      role: "user",
      content: "Explain authentication.",
    },
    {
      role: "assistant",
      content: "Authentication verifies identity.",
    },
  ];
}

function createCurrentFile(): CurrentFileContext {
  return {
    name: "AuthService.ts",
    path: "src/auth/AuthService.ts",
    content: "export class AuthService {}",
  };
}

function createContext(): AIContext {
  return {
    projectName: "Demo",
    projectPath: "/demo",
    generatedAt: new Date().toISOString(),
    totalFiles: 1,
    totalSize: 100,
    repositorySummary: "Authentication project.",
    files: [
      {
        path: "/demo/src/auth/AuthService.ts",
        relativePath: "src/auth/AuthService.ts",
        name: "AuthService",
        extension: ".ts",
        language: "TypeScript",
        size: 100,
        lastModified: 1,
        chunks: [
          {
            id: "chunk-0",
            index: 0,
            startLine: 1,
            endLine: 2,
            tokenCount: 5,
            content: "export class AuthService {}",
          },
        ],
      },
    ],
  };
}

describe("PromptBuilder", () => {
  it("includes the system section by default", () => {
    const prompt = builder.build({
      messages: createMessages(),
    });

    expect(prompt).toContain("SYSTEM");
    expect(prompt).toContain("PRIMARY OBJECTIVE");
  });

  it("omits the system section when disabled", () => {
    const prompt = builder.build({
      messages: createMessages(),
      includeInstructions: false,
    });

    expect(prompt).not.toContain("SYSTEM");
  });

  it("includes the current file section", () => {
    const prompt = builder.build({
      messages: createMessages(),
      currentFile: createCurrentFile(),
    });

    expect(prompt).toContain("CURRENTLY OPEN FILE");
    expect(prompt).toContain("AuthService.ts");
  });

  it("includes code intelligence context", () => {
    const prompt = builder.build({
      messages: createMessages(),
      codeContext: "class AuthService {}",
    });

    expect(prompt).toContain("CODE INTELLIGENCE CONTEXT");
    expect(prompt).toContain("class AuthService {}");
  });

  it("includes repository intelligence", () => {
    const prompt = builder.build({
      messages: createMessages(),
      repositoryContext: "Layered architecture",
    });

    expect(prompt).toContain("REPOSITORY INTELLIGENCE");
    expect(prompt).toContain("Layered architecture");
  });

  it("includes retrieved code context", () => {
    const prompt = builder.build({
      messages: createMessages(),
      retrievedContext: "src/auth/AuthService.ts",
    });

    expect(prompt).toContain("RETRIEVED CODE CONTEXT");
    expect(prompt).toContain("src/auth/AuthService.ts");
  });

  it("includes the conversation section", () => {
    const prompt = builder.build({
      messages: createMessages(),
    });

    expect(prompt).toContain("CONVERSATION");
    expect(prompt).toContain("User:");
    expect(prompt).toContain("Assistant:");
  });

  it("formats user messages", () => {
    const prompt = builder.build({
      messages: createMessages(),
    });

    expect(prompt).toContain(
      "User:\nExplain authentication."
    );
  });

  it("formats assistant messages", () => {
    const prompt = builder.build({
      messages: createMessages(),
    });

    expect(prompt).toContain(
      "Assistant:\nAuthentication verifies identity."
    );
  });

  it("includes formatted repository context", () => {
    const prompt = builder.build({
      messages: createMessages(),
      context: createContext(),
    });

    expect(prompt).toContain("PROJECT");
    expect(prompt).toContain("Name: Demo");
    expect(prompt).toContain(
      "File: src/auth/AuthService.ts"
    );
  });

  it("omits optional sections when not provided", () => {
    const prompt = builder.build({
      messages: createMessages(),
    });

    // These strings only appear inside the optional sections.
    expect(prompt).not.toContain(
      "This file should be considered the PRIMARY context"
    );

    expect(prompt).not.toContain(
      "class AuthService {}"
    );

    expect(prompt).not.toContain(
      "Layered architecture"
    );

    expect(prompt).not.toContain(
      "src/auth/AuthService.ts"
    );

    // Conversation should still be present.
    expect(prompt).toContain("CONVERSATION");
  });

  it("builds sections in the expected order", () => {
    const prompt = builder.build({
      messages: createMessages(),
      currentFile: createCurrentFile(),
      codeContext: "code",
      repositoryContext: "repo",
      retrievedContext: "retrieved",
      context: createContext(),
    });

    expect(
      prompt.indexOf("SYSTEM")
    ).toBeLessThan(
      prompt.indexOf("CURRENTLY OPEN FILE")
    );

    expect(
      prompt.indexOf("CURRENTLY OPEN FILE")
    ).toBeLessThan(
      prompt.indexOf("CODE INTELLIGENCE CONTEXT")
    );

    expect(
      prompt.indexOf("CODE INTELLIGENCE CONTEXT")
    ).toBeLessThan(
      prompt.indexOf("REPOSITORY INTELLIGENCE")
    );

    expect(
      prompt.indexOf("REPOSITORY INTELLIGENCE")
    ).toBeLessThan(
      prompt.indexOf("CONVERSATION")
    );

    expect(
      prompt.indexOf("CONVERSATION")
    ).toBeLessThan(
      prompt.indexOf("RETRIEVED CODE CONTEXT")
    );

    expect(
      prompt.indexOf("RETRIEVED CODE CONTEXT")
    ).toBeLessThan(
      prompt.indexOf("PROJECT")
    );
  });
});