import { useState } from "react";

import type { Diagnostic } from "../types/diagnostics";

export function useDiagnostics() {
  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([]);

  function updateDiagnostics(items: Diagnostic[]) {
    setDiagnostics(items);
  }

  return {
    diagnostics,
    updateDiagnostics,
  };
}