import type { Reference } from "../../code-intelligence/Reference";

import type { ToolResponse } from "../ToolResponse";

/**
 * Maps Find References results
 * into a tool response.
 */
export class FindReferencesMapper {
  toResult(
    references: Reference[]
  ): ToolResponse {
    return {
      type: "find-references",
      references,
    };
  }
}

export const findReferencesMapper =
  new FindReferencesMapper();