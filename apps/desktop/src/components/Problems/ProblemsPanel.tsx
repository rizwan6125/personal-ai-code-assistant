import type { Diagnostic } from "../../types/diagnostics";

import "./ProblemsPanel.css";

interface ProblemsPanelProps {
  diagnostics: Diagnostic[];

  onSelect(
    diagnostic: Diagnostic
  ): void;
}

export default function ProblemsPanel({
  diagnostics,
  onSelect,
}: ProblemsPanelProps) {
  if (diagnostics.length === 0) {
    return (
      <div className="problems-empty">
        <h3>✅ No problems found</h3>

        <p>
          Your workspace is clean.
        </p>
      </div>
    );
  }

  return (
    <div className="problems-panel">
      {diagnostics.map(
        (diagnostic) => (
          <button
            key={diagnostic.id}
            className="problem-item"
            onClick={() =>
              onSelect(
                diagnostic
              )
            }
          >
            <div className="problem-message">
              {diagnostic.message}
            </div>

            <div className="problem-location">
              {
                diagnostic.relativePath
              }
              :
              {diagnostic.line}
            </div>
          </button>
        )
      )}
    </div>
  );
}