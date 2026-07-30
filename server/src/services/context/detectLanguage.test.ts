import { describe, expect, it } from "vitest";

import { detectLanguage } from "./detectLanguage";

describe("detectLanguage", () => {
  it("detects TypeScript", () => {
    expect(
      detectLanguage("ts")
    ).toBe("TypeScript");
  });

  it("detects TSX", () => {
    expect(
      detectLanguage("tsx")
    ).toBe("TypeScript React");
  });

  it("detects JavaScript", () => {
    expect(
      detectLanguage("js")
    ).toBe("JavaScript");
  });

  it("detects Python", () => {
    expect(
      detectLanguage("py")
    ).toBe("Python");
  });

  it("detects Java", () => {
    expect(
      detectLanguage("java")
    ).toBe("Java");
  });

  it("detects Markdown", () => {
    expect(
      detectLanguage("md")
    ).toBe("Markdown");
  });

  it("detects JSON", () => {
    expect(
      detectLanguage("json")
    ).toBe("JSON");
  });

  it("ignores a leading dot", () => {
    expect(
      detectLanguage(".ts")
    ).toBe("TypeScript");
  });

  it("is case insensitive", () => {
    expect(
      detectLanguage("TS")
    ).toBe("TypeScript");
  });

  it("returns Unknown for unsupported extensions", () => {
    expect(
      detectLanguage("abc")
    ).toBe("Unknown");
  });

  it("returns Unknown for an empty extension", () => {
    expect(
      detectLanguage("")
    ).toBe("Unknown");
  });

  it("returns Unknown for only a dot", () => {
    expect(
      detectLanguage(".")
    ).toBe("Unknown");
  });
});