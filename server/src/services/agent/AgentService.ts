import type {
  ChatServiceRequest,
} from "@personal-ai/shared";

import { executionEngine } from "./ExecutionEngine";
import { goalPlanner } from "./GoalPlanner";
import { planParser } from "./PlanParser";
import { planningService } from "./PlanningService";
import { progressTracker } from "./ProgressTracker";
import { recoveryEngine } from "./RecoveryEngine";
import { validationEngine } from "./ValidationEngine";

/**
 * Coordinates agent planning
 * and execution.
 */
export class AgentService {
  /**
   * Executes a user goal.
   *
   * Returns undefined when the
   * request is not an agent task.
   */
  async execute(
    request: ChatServiceRequest
  ) {
    const goal =
      request.messages.at(-1)?.content ??
      "";

    const projectPath =
      request.projectPath ?? "";

    let plan;

    try {
      const rawPlan =
        await planningService.generatePlan(
          goal
        );

      plan =
        planParser.parse(
          rawPlan
        );
    } catch {
      /**
       * Fallback to the
       * deterministic planner.
       */
      plan =
        goalPlanner.plan(
          goal
        );
    }

    if (!plan) {
      return;
    }

    const results =
      await executionEngine.execute(
        plan,
        projectPath
      );

    const valid =
      validationEngine.validate(
        plan,
        results
      );

    const progress =
      progressTracker.getProgress(
        plan,
        results
      );

    const failedStep =
      recoveryEngine.getFailedStep(
        plan,
        results
      );

    return {
      plan,
      results,
      valid,
      progress,
      failedStep,
    };
  }
}

/**
 * Shared singleton.
 */
export const agentService =
  new AgentService();