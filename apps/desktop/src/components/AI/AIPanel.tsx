import {
  useEffect,
  useState,
} from "react";

import { useAIContext } from "../../context/AIContext";

import AIHeader from "./AIHeader";
import AITabBar, {
  type AITab,
} from "./AITabBar";

import AIChat from "./AIChat";
import AIEditWorkspace from "./AIEditWorkspace";

import "./AIPanel.css";

interface CurrentFile {
  path: string;
  name: string;
  content: string;
}

interface AIPanelProps {
  projectPath: string;

  currentFile?: CurrentFile;

  onApplyPreview?: (
    preview: string,
    file: CurrentFile
  ) => void;
}

/**
 * AI Workspace
 *
 * Responsibilities
 * - Header
 * - Tab Navigation
 * - Route to active AI workspace
 * - Automatically switch tabs when an AI workflow executes
 */
export default function AIPanel({
  projectPath,
  currentFile,
  onApplyPreview,
}: AIPanelProps) {
  const [activeTab, setActiveTab] =
    useState<AITab>("chat");

  const { state } =
    useAIContext();

  /**
   * Automatically switch to the
   * appropriate tab after an AI
   * workflow is executed.
   */
  useEffect(() => {
    if (!state.workflow) {
      return;
    }

    switch (state.workflow) {
      case "chat":
        setActiveTab("chat");
        break;

      case "explain":
        setActiveTab("explain");
        break;

      case "review":
        setActiveTab("review");
        break;

      case "refactor":
        setActiveTab("refactor");
        break;

      case "tests":
        setActiveTab("tests");
        break;

      case "documentation":
        setActiveTab("docs");
        break;

      case "generate":
        setActiveTab("edit");
        break;
    }
  }, [state.workflow]);

  return (
    <div className="ai-panel">
      <AIHeader />

      <AITabBar
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <div className="ai-panel-content">
        {activeTab === "chat" && (
          <AIChat
            projectPath={projectPath}
            currentFile={currentFile}
          />
        )}

        {activeTab === "edit" && (
          <AIEditWorkspace
            projectPath={projectPath}
            currentFile={currentFile}
            onApplyPreview={
              onApplyPreview
            }
          />
        )}

        {activeTab === "explain" && (
          <div className="ai-placeholder">
            <h3>✨ Explain</h3>

            {state.loading && (
              <p>Generating...</p>
            )}

            {state.error && (
              <pre>
                {state.error.message}
              </pre>
            )}

            {state.response && (
              <pre>
                {state.response.markdown}
              </pre>
            )}

            {!state.loading &&
              !state.response &&
              !state.error && (
                <p>
                  Explain the
                  currently selected
                  file.
                </p>
              )}
          </div>
        )}

        {activeTab === "review" && (
          <div className="ai-placeholder">
            <h3>🔍 Review</h3>

            <p>
              Coming in Phase 17.4
            </p>
          </div>
        )}

        {activeTab === "refactor" && (
          <div className="ai-placeholder">
            <h3>♻️ Refactor</h3>

            {state.loading && (
              <p>Generating...</p>
            )}

            {state.error && (
              <pre>
                {state.error.message}
              </pre>
            )}

            {state.response && (
              <pre>
                {state.response.markdown}
              </pre>
            )}

            {!state.loading &&
              !state.response &&
              !state.error && (
                <p>
                  Refactor the
                  currently selected
                  file.
                </p>
              )}
          </div>
        )}

        {activeTab === "tests" && (
          <div className="ai-placeholder">
            <h3>🧪 Tests</h3>

            <p>
              Coming in Phase 17.6
            </p>
          </div>
        )}

        {activeTab === "docs" && (
          <div className="ai-placeholder">
            <h3>📄 Documentation</h3>

            <p>
              Coming in Phase 17.7
            </p>
          </div>
        )}
      </div>
    </div>
  );
}