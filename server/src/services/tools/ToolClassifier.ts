import { ToolType } from "@personal-ai/shared";

/**
 * Determines whether a user request
 * should execute an IDE tool.
 */
export class ToolClassifier {
  /**
   * Classify a user request.
   */
  classify(question: string): ToolType {
    const text = question.toLowerCase();

    // -----------------------------
    // Go To Definition
    // -----------------------------
    if (
      this.containsAny(text, [
        "go to definition",
        "goto definition",
        "jump to definition",
        "definition of",
      ])
    ) {
      return ToolType.GO_TO_DEFINITION;
    }

    // -----------------------------
    // Find References
    // -----------------------------
    if (
      this.containsAny(text, [
        "find references",
        "find usages",
        "find usage",
        "references of",
        "references to",
        "show references",
        "show usages",
        "where is",
        "where is this used",
        "where is it used",
        "who uses",
        "used by",
      ])
    ) {
      return ToolType.FIND_REFERENCES;
    }

    // -----------------------------
    // Rename Symbol
    // -----------------------------
    if (
      this.containsAny(text, [
        "rename",
        "rename symbol",
      ])
    ) {
      return ToolType.RENAME_SYMBOL;
    }

    return ToolType.NONE;
  }

  /**
   * Returns true if any keyword
   * exists within the text.
   */
  private containsAny(
    text: string,
    keywords: string[]
  ): boolean {
    return keywords.some((keyword) =>
      text.includes(keyword)
    );
  }
}

export const toolClassifier =
  new ToolClassifier();