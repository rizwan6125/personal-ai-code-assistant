import { useAIWorkflow } from "./useAIWorkflow";

import type {
  AIRequest,
} from "../../services/ai";

export interface UseExplain {
  loading: boolean;

  error: Error |null;

  markdown: string;

  explain(
    request: AIRequest
  ): Promise<void>;
}

export function useExplain(): UseExplain {
  const workflow =
    useAIWorkflow();

  const explain = async (
    request: AIRequest
  ): Promise<void> => {
    await workflow.execute({
      workflow: "explain",

      request,
    });
  };

  return {
    loading: workflow.loading,

    error: workflow.error,

    markdown:
      workflow.response?.markdown ??
      "",

    explain,
  };
}