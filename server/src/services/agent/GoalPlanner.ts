import {
  ToolType,
  type Plan,
  type PlanStep,
} from "@personal-ai/shared";

/**
 * Generates execution plans
 * for supported tool requests.
 */
export class GoalPlanner {
  /**
   * Attempts to create a plan.
   */
  plan(
    goal: string
  ): Plan | undefined {
    const text =
      goal.toLowerCase();

    const steps: PlanStep[] = [];

    if (
      text.includes("rename")
    ) {
      steps.push(
        this.createRenameStep(
          goal
        )
      );
    }

    if (
      text.includes("reference")
    ) {
      steps.push(
        this.createStep(
          "step-2",
          goal,
          ToolType.FIND_REFERENCES,
          steps.length > 0
            ? ["step-1"]
            : []
        )
      );
    }

    if (
      text.includes("definition")
    ) {
      steps.push(
        this.createStep(
          "step-3",
          goal,
          ToolType.GO_TO_DEFINITION,
          steps.length > 0
            ? [
                steps[
                  steps.length - 1
                ].id,
              ]
            : []
        )
      );
    }

    if (steps.length === 0) {
      return;
    }

    return {
      goal,
      requiresConfirmation:
        steps.length > 1,
      steps,
    };
  }

  /**
   * Creates a rename step.
   */
  private createRenameStep(
    goal: string
  ): PlanStep {
    const match =
      goal.match(
        /rename\s+(\w+)\s+to\s+(\w+)/i
      );

    return {
      id: "step-1",
      description: goal,
      tool:
        ToolType.RENAME_SYMBOL,
      input: {
        goal,
        symbol:
          match?.[1] ?? "",
        newName:
          match?.[2] ?? "",
      },
      dependsOn: [],
    };
  }

  /**
   * Creates a generic plan step.
   */
  private createStep(
    id: string,
    description: string,
    tool: ToolType,
    dependsOn: string[] = []
  ): PlanStep {
    return {
      id,
      description,
      tool,
      input: {
        goal: description,
      },
      dependsOn,
    };
  }
}

export const goalPlanner =
  new GoalPlanner();