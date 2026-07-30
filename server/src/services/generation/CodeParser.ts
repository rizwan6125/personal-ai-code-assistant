/**
 * Cleans source code returned
 * by the LLM.
 */
export class CodeParser {
  /**
   * Extracts generated
   * TypeScript code.
   */
  parse(
    response: string
  ): string {
    const code =
      this.removeCodeFences(
        response
      ).trim();

    if (!code) {
      throw new Error(
        "Generated code is empty."
      );
    }

    return code;
  }

  /**
   * Removes Markdown code
   * fences if present.
   */
  private removeCodeFences(
    text: string
  ): string {
    return text
      .replace(
        /^```(?:typescript|ts|javascript|js)?/i,
        ""
      )
      .replace(
        /```$/,
        ""
      )
      .trim();
  }
}

/**
 * Shared singleton.
 */
export const codeParser =
  new CodeParser();