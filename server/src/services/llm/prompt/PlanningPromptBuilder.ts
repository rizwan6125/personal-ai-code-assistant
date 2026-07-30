/**
 * Builds prompts used by
 * the AI planning engine.
 */
export class PlanningPromptBuilder {
  /**
   * Builds a planning prompt.
   */
  build(
    goal: string
  ): string {
    return [
      "You are an AI software engineering planner.",
      "",
      "Your job is to convert a user goal into a valid execution plan.",
      "",
      "Return ONLY valid JSON.",
      "",
      "Never explain.",
      "Never use markdown.",
      "Never wrap JSON inside code fences.",
      "",
      "The JSON must match:",
      "",
      "{",
      '  "goal": string,',
      '  "requiresConfirmation": boolean,',
      '  "steps": [',
      "    {",
      '      "id": string,',
      '      "description": string,',
      '      "tool": string,',
      '      "input": object,',
      '      "dependsOn": string[]',
      "    }",
      "  ]",
      "}",
      "",
      "Supported tools:",
      "- RENAME_SYMBOL",
      "- FIND_REFERENCES",
      "- GO_TO_DEFINITION",
      "",
      `User Goal: ${goal}`,
    ].join("\n");
  }
}

/**
 * Shared singleton.
 */
export const planningPromptBuilder =
  new PlanningPromptBuilder();