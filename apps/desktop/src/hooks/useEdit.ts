import { useCallback, useState } from "react";

import {
  editCode,
  type EditRequest,
  type EditResult,
} from "../services/api";

/**
 * Manages AI edit requests.
 */
export function useEdit() {
  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<EditResult | null>(null);

  const [error, setError] =
    useState<string>();

  const edit = useCallback(
    async (
      request: EditRequest
    ) => {
      setLoading(true);
      setError(undefined);

      try {
        const response =
          await editCode(request);

        setResult(response);

        return response;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unknown error";

        setError(message);

        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const clear = useCallback(() => {
    setResult(null);
    setError(undefined);
  }, []);

  return {
    edit,
    clear,
    loading,
    error,
    result,
  };
}