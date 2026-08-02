import { useExplain } from "./useExplain";
import { useRefactor } from "./useRefactor";

import type { AIRequest } from "../../services/ai";

export interface UseAI {
  explain(
    request: AIRequest
  ): Promise<void>;

  review(
    request: AIRequest
  ): Promise<void>;

  refactor(
    request: AIRequest
  ): Promise<void>;

  generateTests(
    request: AIRequest
  ): Promise<void>;

  generateDocumentation(
    request: AIRequest
  ): Promise<void>;

  loading: boolean;

  markdown: string;

  error: Error | null;
}

export function useAI(): UseAI {
  const explain = useExplain();

  const refactor =
    useRefactor();

  return {
    explain: explain.explain,

    review: async (
      request: AIRequest
    ): Promise<void> => {
      console.log(
        "🚧 Review workflow not implemented yet.",
        request
      );
    },

    refactor: async (
  request: AIRequest
): Promise<void> => {
  await refactor.refactor(request);
},

    generateTests: async (
      request: AIRequest
    ): Promise<void> => {
      console.log(
        "🚧 Test generation not implemented yet.",
        request
      );
    },

    generateDocumentation: async (
      request: AIRequest
    ): Promise<void> => {
      console.log(
        "🚧 Documentation generation not implemented yet.",
        request
      );
    },

    loading:
      explain.loading ||
      refactor.loading,

    markdown:
      refactor.markdown ||
      explain.markdown,

    error:
      refactor.error ??
      explain.error,
  };
}