import { describe, expect, it } from "vitest";

import { queryAnalyzer } from "./QueryAnalyzer";

describe("QueryAnalyzer", () => {
  it("extracts keywords from a simple query", () => {
    const result =
      queryAnalyzer.analyze(
        "review authentication flow"
      );

    expect(result.keywords).toContain(
      "review"
    );

    expect(result.keywords).toContain(
      "authentication"
    );

    expect(result.keywords).toContain(
      "flow"
    );
  });

  it("returns no keywords for an empty query", () => {
    const result =
      queryAnalyzer.analyze("");

    expect(result.keywords).toEqual([]);
    expect(result.symbols).toEqual([]);
  });

  it("returns no keywords for whitespace", () => {
    const result =
      queryAnalyzer.analyze(
        "      "
      );

    expect(result.keywords).toEqual([]);
    expect(result.symbols).toEqual([]);
  });

  it("removes duplicate keywords", () => {
    const result =
      queryAnalyzer.analyze(
        "review review review authentication authentication"
      );

    expect(
      result.keywords.filter(
        k => k === "review"
      )
    ).toHaveLength(1);

    expect(
      result.keywords.filter(
        k => k === "authentication"
      )
    ).toHaveLength(1);
  });

  it("normalises uppercase input", () => {
    const result =
      queryAnalyzer.analyze(
        "REVIEW AUTHENTICATION FLOW"
      );

    expect(result.keywords).toContain(
      "review"
    );

    expect(result.keywords).toContain(
      "authentication"
    );

    expect(result.keywords).toContain(
      "flow"
    );
  });

  it("filters one-character words", () => {
    const result =
      queryAnalyzer.analyze(
        "a b c review x y"
      );

    expect(result.keywords).toContain(
      "review"
    );

    expect(result.keywords).not.toContain(
      "a"
    );

    expect(result.keywords).not.toContain(
      "b"
    );

    expect(result.keywords).not.toContain(
      "c"
    );
  });

  it("extracts probable symbols", () => {
    const result =
      queryAnalyzer.analyze(
        "Review AuthenticationService"
      );

    expect(
      result.symbols.length
    ).toBeGreaterThan(0);
  });

  it("returns keywords without duplicates", () => {
    const result =
      queryAnalyzer.analyze(
        "login login login login"
      );

    expect(
      new Set(result.keywords).size
    ).toBe(
      result.keywords.length
    );
  });
});