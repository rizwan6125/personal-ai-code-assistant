import { useAIContext } from "../../context/AIContext";

import {
  aiWorkflowService,
} from "../../services/ai";

import type {
  AIRequest,
  AIWorkflowResponse,
  AIWorkflowType,
} from "../../services/ai";

export interface ExecuteWorkflowRequest {
  workflow: AIWorkflowType;

  request: AIRequest;
}

export interface UseAIWorkflow {
  loading: boolean;

  error: Error | null;

  response: AIWorkflowResponse | null;

  execute(
    request: ExecuteWorkflowRequest
  ): Promise<void>;
}

export function useAIWorkflow(): UseAIWorkflow {
  const {
    state,
    setLoading,
    setWorkflow,
    setResponse,
    setError,
  } = useAIContext();

  const execute = async (
    workflowRequest: ExecuteWorkflowRequest
  ): Promise<void> => {
    setWorkflow(
      workflowRequest.workflow
    );

    setLoading(true);

    setError(null);

    try {
      console.log(
        "Executing workflow:",
        workflowRequest.workflow
      );

      /**
       * TODO:
       * Replace this placeholder with
       * AIContextCollector.collect()
       */
      const context = {} as never;

      const result =
        await aiWorkflowService.execute({
          workflow:
            workflowRequest.workflow,

          request:
            workflowRequest.request,

          context,
        });

      setResponse(result);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading: state.loading,

    error: state.error,

    response: state.response,

    execute,
  };
}