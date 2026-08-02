import { useAIWorkflow } from "./useAIWorkflow";

import type { AIRequest } from "../../services/ai";

export interface UseRefactor {
  loading: boolean;

  error: Error | null;

  markdown: string;

  refactor(
    request: AIRequest
  ): Promise<void>;
}

export function useRefactor(): UseRefactor {
  const workflow =
    useAIWorkflow();

  async function refactor(
    request: AIRequest
  ): Promise<void> {
    await workflow.execute({
      workflow: "refactor",

      request,
    });
  }

  return {
    loading: workflow.loading,

    error: workflow.error,

    markdown:
      workflow.response?.markdown ??
      "",

    refactor,
  };
}