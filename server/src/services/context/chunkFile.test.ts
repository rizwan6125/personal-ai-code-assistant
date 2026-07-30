import { describe, expect, it } from "vitest";

import { chunkFile } from "./chunkFile";

describe("chunkFile", () => {
  it("returns an empty array for empty content", () => {
    expect(chunkFile("")).toEqual([]);
  });

  it("returns an empty array for whitespace-only content", () => {
    expect(
      chunkFile("   \n\t\n  ")
    ).toEqual([]);
  });

  it("creates a single chunk for a small file", () => {
    const chunks = chunkFile(
      "line1\nline2\nline3"
    );

    expect(chunks).toHaveLength(1);

    expect(chunks[0]).toMatchObject({
      id: "chunk-0",
      index: 0,
      startLine: 1,
      endLine: 3,
      content: "line1\nline2\nline3",
    });

    expect(chunks[0].tokenCount).toBeGreaterThan(0);
  });

  it("creates multiple chunks using a custom chunk size", () => {
    const content = [
      "1",
      "2",
      "3",
      "4",
      "5",
    ].join("\n");

    const chunks = chunkFile(
      content,
      2
    );

    expect(chunks).toHaveLength(3);
  });

  it("assigns sequential chunk ids", () => {
    const chunks = chunkFile(
      "1\n2\n3\n4\n5",
      2
    );

    expect(chunks[0].id).toBe("chunk-0");
    expect(chunks[1].id).toBe("chunk-1");
    expect(chunks[2].id).toBe("chunk-2");
  });

  it("assigns sequential chunk indexes", () => {
    const chunks = chunkFile(
      "1\n2\n3\n4\n5",
      2
    );

    expect(chunks[0].index).toBe(0);
    expect(chunks[1].index).toBe(1);
    expect(chunks[2].index).toBe(2);
  });

  it("calculates correct line numbers", () => {
    const chunks = chunkFile(
      "1\n2\n3\n4\n5",
      2
    );

    expect(chunks[0].startLine).toBe(1);
    expect(chunks[0].endLine).toBe(2);

    expect(chunks[1].startLine).toBe(3);
    expect(chunks[1].endLine).toBe(4);

    expect(chunks[2].startLine).toBe(5);
    expect(chunks[2].endLine).toBe(5);
  });

  it("preserves empty lines inside chunks", () => {
    const chunks = chunkFile(
      "line1\n\nline3",
      10
    );

    expect(chunks).toHaveLength(1);

    expect(
      chunks[0].content
    ).toContain("\n\n");
  });

  it("stores the remaining lines in the final chunk", () => {
    const chunks = chunkFile(
      "1\n2\n3\n4\n5",
      2
    );

    expect(
      chunks[2].content
    ).toBe("5");
  });

  it("estimates token count", () => {
    const chunks = chunkFile(
      "abcdefgh",
      10
    );

    expect(
      chunks[0].tokenCount
    ).toBe(2);
  });

  it("uses the provided chunk size", () => {
    const chunks = chunkFile(
      "1\n2\n3\n4",
      1
    );

    expect(chunks).toHaveLength(4);
  });

  it("returns exactly one chunk when chunk size exceeds file length", () => {
    const chunks = chunkFile(
      "1\n2\n3",
      100
    );

    expect(chunks).toHaveLength(1);

    expect(
      chunks[0].content
    ).toBe("1\n2\n3");
  });
});