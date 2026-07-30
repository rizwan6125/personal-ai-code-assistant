import type { Plan } from "@personal-ai/shared";

/**
 * Parses execution plans
 * returned by the LLM.
 */
export class PlanParser {
  /**
   * Parses a raw LLM response
   * into a Plan.
   */
  parse(
    response: string
  ): Plan {
    const cleaned =
      this.removeCodeFences(
        response
      );

    let parsed: unknown;

    try {
      parsed = JSON.parse(
        cleaned
      );
    } catch (error) {
      throw new Error(
        `Failed to parse execution plan: ${
          error instanceof Error
            ? error.message
            : "Unknown JSON error."
        }`
      );
    }

    this.validate(parsed);

    return parsed as Plan;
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
        /^```(?:json)?\s*/i,
        ""
      )
      .replace(
        /\s*```$/,
        ""
      )
      .trim();
  }

  /**
   * Basic structural validation.
   */
  private validate(
    plan: unknown
  ): void {
    if (
      typeof plan !==
        "object" ||
      plan === null
    ) {
      throw new Error(
        "Invalid plan."
      );
    }

    const value =
      plan as Partial<Plan>;

    if (
      typeof value.goal !==
      "string"
    ) {
      throw new Error(
        "Plan goal is missing."
      );
    }

    if (
      !Array.isArray(
        value.steps
      )
    ) {
      throw new Error(
        "Plan steps are missing."
      );
    }

    for (const step of value.steps) {
      if (
        typeof step !==
          "object" ||
        step === null
      ) {
        throw new Error(
          "Plan contains an invalid step."
        );
      }
    }
  }
}

/**
 * Shared singleton.
 */
export const planParser =
  new PlanParser();