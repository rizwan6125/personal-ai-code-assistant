import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type {
  AIWorkflowResponse,
  AIWorkflowType,
} from "../services/ai";

export interface AIState {
  loading: boolean;

  workflow?: AIWorkflowType;

  response: AIWorkflowResponse | null;

  error: Error | null;
}

interface AIContextValue {
  state: AIState;

  setLoading(
    loading: boolean
  ): void;

  setWorkflow(
    workflow?: AIWorkflowType
  ): void;

  setResponse(
    response: AIWorkflowResponse | null
  ): void;

  setError(
    error: Error | null
  ): void;

  clear(): void;
}

const AIContext =
  createContext<
    AIContextValue | undefined
  >(undefined);

export function AIProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, setState] =
    useState<AIState>({
      loading: false,
      workflow: undefined,
      response: null,
      error: null,
    });

  const value = useMemo(
    () => ({
      state,

      setLoading(
        loading: boolean
      ) {
        setState((previous) => ({
          ...previous,
          loading,
        }));
      },

      setWorkflow(
        workflow?: AIWorkflowType
      ) {
        setState((previous) => ({
          ...previous,
          workflow,
        }));
      },

      setResponse(
        response: AIWorkflowResponse | null
      ) {
        setState((previous) => ({
          ...previous,
          response,
        }));
      },

      setError(
        error: Error | null
      ) {
        setState((previous) => ({
          ...previous,
          error,
        }));
      },

      clear() {
        setState({
          loading: false,
          workflow: undefined,
          response: null,
          error: null,
        });
      },
    }),
    [state]
  );

  return (
    <AIContext.Provider
      value={value}
    >
      {children}
    </AIContext.Provider>
  );
}

export function useAIContext() {
  const context =
    useContext(AIContext);

  if (!context) {
    throw new Error(
      "useAIContext must be used inside AIProvider."
    );
  }

  return context;
}