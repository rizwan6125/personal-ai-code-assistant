import { useState } from "react";

import ProblemsPanel from "../Problems/ProblemsPanel";

import type { Diagnostic } from "../../types/diagnostics";

import "./BottomPanel.css";

export type BottomTab =
  | "problems"
  | "output"
  | "terminal";

interface BottomPanelProps {
  diagnostics: Diagnostic[];

  onSelectDiagnostic(
    diagnostic: Diagnostic
  ): void;
}

export default function BottomPanel({
  diagnostics,
  onSelectDiagnostic,
}: BottomPanelProps) {
  const [tab, setTab] =
    useState<BottomTab>("problems");

  return (
    <div className="bottom-panel">
      <div className="bottom-panel-tabs">
        <TabButton
          active={tab === "problems"}
          onClick={() =>
            setTab("problems")
          }
        >
          Problems
        </TabButton>

        <TabButton
          active={tab === "output"}
          onClick={() =>
            setTab("output")
          }
        >
          Output
        </TabButton>

        <TabButton
          active={tab === "terminal"}
          onClick={() =>
            setTab("terminal")
          }
        >
          Terminal
        </TabButton>
      </div>

      <div className="bottom-panel-content">
        {tab === "problems" && (
          <ProblemsPanel
            diagnostics={diagnostics}
            onSelect={
              onSelectDiagnostic
            }
          />
        )}

        {tab === "output" && (
          <Placeholder title="Output" />
        )}

        {tab === "terminal" && (
          <Placeholder title="Terminal" />
        )}
      </div>
    </div>
  );
}

function TabButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick(): void;
}) {
  return (
    <button
      className={
        active ? "active" : ""
      }
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Placeholder({
  title,
}: {
  title: string;
}) {
  return (
    <div className="bottom-placeholder">
      <h3>{title}</h3>

      <p>Coming soon...</p>
    </div>
  );
}