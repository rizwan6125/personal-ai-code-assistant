import { beforeEach, describe, expect, it, vi } from "vitest";
import { promises as fs } from "fs";

import type { IndexedFile } from "@personal-ai/shared";

import { buildFileContext } from "./buildFileContext";

vi.mock("fs", () => ({
  promises: {
    readFile: vi.fn(),
  },
}));

const mockedReadFile = vi.mocked(fs.readFile);

function createFile(): IndexedFile {
  return {
    path: "/project/src/example.ts",
    relativePath: "src/example.ts",
    name: "example",
    extension: ".ts",
    size: 120,
    lastModified: 123456789,
  };
}

describe("buildFileContext", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("reads the file from disk", async () => {
    mockedReadFile.mockResolvedValue(
      "const x = 1;"
    );

    const file = createFile();

    await buildFileContext(file);

    expect(mockedReadFile).toHaveBeenCalledWith(
      file.path,
      "utf-8"
    );
  });

  it("copies file metadata", async () => {
    mockedReadFile.mockResolvedValue(
      "const x = 1;"
    );

    const file = createFile();

    const context =
      await buildFileContext(file);

    expect(context.path).toBe(file.path);
    expect(context.relativePath).toBe(
      file.relativePath
    );
    expect(context.name).toBe(file.name);
    expect(context.extension).toBe(
      file.extension
    );
    expect(context.size).toBe(file.size);
    expect(context.lastModified).toBe(
      file.lastModified
    );
  });

  it("detects the programming language", async () => {
    mockedReadFile.mockResolvedValue(
      "const x = 1;"
    );

    const context =
      await buildFileContext(
        createFile()
      );

    expect(context.language).toBe(
      "TypeScript"
    );
  });

  it("creates code chunks", async () => {
    mockedReadFile.mockResolvedValue(
      "line1\nline2\nline3"
    );

    const context =
      await buildFileContext(
        createFile()
      );

    expect(context.chunks).toHaveLength(1);

    expect(
      context.chunks[0].content
    ).toContain("line1");
  });

  it("returns an empty chunk list for an empty file", async () => {
    mockedReadFile.mockResolvedValue("");

    const context =
      await buildFileContext(
        createFile()
      );

    expect(context.chunks).toEqual([]);
  });

  it("supports different file types", async () => {
    mockedReadFile.mockResolvedValue(
      "print('hello')"
    );

    const file = {
      ...createFile(),
      extension: ".py",
    };

    const context =
      await buildFileContext(file);

    expect(context.language).toBe(
      "Python"
    );
  });

  it("propagates readFile errors", async () => {
    mockedReadFile.mockRejectedValue(
      new Error("File not found")
    );

    await expect(
      buildFileContext(createFile())
    ).rejects.toThrow(
      "File not found"
    );
  });

  it("creates chunks containing the original content", async () => {
    const content =
      "function test() {\n  return true;\n}";

    mockedReadFile.mockResolvedValue(
      content
    );

    const context =
      await buildFileContext(
        createFile()
      );

    expect(
      context.chunks[0].content
    ).toContain("function test");
  });

  it("preserves file information while transforming content", async () => {
    mockedReadFile.mockResolvedValue(
      "export const value = 42;"
    );

    const file = createFile();

    const context =
      await buildFileContext(file);

    expect(context.name).toBe("example");
    expect(context.language).toBe(
      "TypeScript"
    );
    expect(context.chunks.length).toBe(1);
  });
});