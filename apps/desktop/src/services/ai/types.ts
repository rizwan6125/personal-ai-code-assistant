import type { AIContext } from "@personal-ai/shared";

/**
 * Supported AI workflow types.
 */
export type AIWorkflowType =
  | "chat"
  | "explain"
  | "review"
  | "generate"
  | "refactor"
  | "tests"
  | "documentation";

/**
 * Generic request used by every AI workflow.
 */
export interface AIRequest {
  /**
   * User prompt or instruction.
   */
  prompt: string;

  /**
   * Optional source code.
   */
  code?: string;

  /**
   * Optional filename.
   */
  filename?: string;

  /**
   * Optional programming language.
   */
  language?: string;

  /**
   * Optional selected code.
   */
  selection?: string;

  /**
   * Optional custom instruction.
   */
  instruction?: string;
}

/**
 * Request sent to the AI workflow service.
 */
export interface AIWorkflowRequest {
  workflow: AIWorkflowType;

  request: AIRequest;

  context: AIContext;
}

export interface CodeBlock {
  language: string;

  code: string;

  filename?: string;
}

export interface Suggestion {
  title: string;

  description: string;

  severity?: "info" | "warning" | "error";
}

export interface AIAction {
  id: string;

  label: string;

  type:
    | "copy"
    | "insert"
    | "replace"
    | "apply"
    | "ignore";
}

export interface AIWorkflowResponse {
  markdown: string;

  codeBlocks: CodeBlock[];

  suggestions: Suggestion[];

  actions: AIAction[];
}

export interface CodeBlock {
  language: string;

  code: string;

  filename?: string;
}