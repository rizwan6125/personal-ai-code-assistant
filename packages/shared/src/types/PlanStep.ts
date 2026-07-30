import { ToolType } from "@personal-ai/shared";

/**
 * Common input shared by all tools.
 */
export interface BaseToolInput {
  /**
   * Original user goal.
   */
  goal: string;
}

/**
 * Input for Rename Symbol.
 */
export interface RenameSymbolInput
  extends BaseToolInput {
  symbol: string;
  newName: string;
}

/**
 * Input for Find References.
 */
export interface FindReferencesInput
  extends BaseToolInput {
  symbol: string;
}

/**
 * Input for Go To Definition.
 */
export interface GoToDefinitionInput
  extends BaseToolInput {
  symbol: string;
}

/**
 * Union of all supported
 * tool inputs.
 */
export type PlanStepInput =
  | RenameSymbolInput
  | FindReferencesInput
  | GoToDefinitionInput
  | BaseToolInput;

/**
 * A single executable step
 * within an agent plan.
 */
export interface PlanStep {
  /**
   * Unique step identifier.
   */
  id: string;

  /**
   * Human-readable description.
   */
  description: string;

  /**
   * Tool that should execute
   * this step.
   */
  tool: ToolType;

  /**
   * Tool-specific input.
   */
  input: PlanStepInput;

  /**
   * Whether this step depends
   * on previous steps.
   */
  dependsOn: string[];
}