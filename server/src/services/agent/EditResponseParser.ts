import type { EditOperation } from "./EditOperation";

/**
 * Parses structured edit responses
 * returned by the language model.
 */
export class EditResponseParser {
  /**
   * Parses a JSON response into
   * edit operations.
   */
  parse(response: string): EditOperation[] {
    const cleaned = response
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "");

    if (!cleaned) {
      throw new Error(
        "Language model returned an empty edit response."
      );
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error(
        "Failed to parse language model edit response."
      );
    }

    if (!Array.isArray(parsed)) {
      throw new Error(
        "Expected an array of edit operations."
      );
    }

    return parsed.map((item, index) =>
      this.validate(item, index)
    );
  }

  /**
   * Validates a single edit operation.
   */
  private validate(
    value: unknown,
    index: number
  ): EditOperation {
    if (!value || typeof value !== "object") {
      throw new Error(
        `Invalid edit operation at index ${index}.`
      );
    }

    const operation = value as Partial<EditOperation>;

    if (!operation.file?.trim()) {
      throw new Error(
        `Missing file in operation ${index}.`
      );
    }

    if (
      operation.type !== "insert" &&
      operation.type !== "replace" &&
      operation.type !== "delete"
    ) {
      throw new Error(
        `Invalid operation type in operation ${index}.`
      );
    }

    if (
      typeof operation.start !== "number" ||
      typeof operation.end !== "number"
    ) {
      throw new Error(
        `Invalid range in operation ${index}.`
      );
    }

    return {
      file: operation.file,
      type: operation.type,
      start: operation.start,
      end: operation.end,
      text: operation.text ?? "",
      reason: operation.reason,
    };
  }
}

/**
 * Shared singleton.
 */
export const editResponseParser =
  new EditResponseParser();