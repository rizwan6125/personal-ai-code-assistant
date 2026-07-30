import { useState } from "react";

import AIChat from "./AIChat";
import EditPreview from "./EditPreview";

import { useEdit } from "../../hooks/useEdit";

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

type AITab = "chat" | "edit";

/**
 * AI Workspace Panel
 *
 * - Chat
 * - AI Code Edit
 */
export default function AIPanel({
  projectPath,
  currentFile,
  onApplyPreview,
}: AIPanelProps) {
  const [activeTab, setActiveTab] =
    useState<AITab>("chat");

  const [instruction, setInstruction] =
    useState("");

  const {
    edit,
    loading,
    error,
    result,
    clear,
  } = useEdit();

  async function handleGenerate() {
    if (!currentFile) {
      return;
    }

    if (!instruction.trim()) {
      return;
    }

    try {
      await edit({
        projectPath,
        file: currentFile.path,
        content: currentFile.content,
        instruction,
      });
    } catch (err) {
      console.error(err);
    }
  }

  function handleReject() {
    clear();
  }

  function handleAccept() {
    if (!result || !currentFile) {
      return;
    }

    onApplyPreview?.(
      result.preview,
      currentFile
    );

    clear();
  }

  return (
    <div className="ai-panel">
      <div className="ai-panel-header">
        🤖 AI Workspace
      </div>

      <div className="ai-tabs">
        <button
          className={
            activeTab === "chat"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("chat")
          }
        >
          💬 Chat
        </button>

        <button
          className={
            activeTab === "edit"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("edit")
          }
        >
          ✏ Edit
        </button>
      </div>

      <div className="ai-panel-content">
        {activeTab === "chat" && (
          <AIChat
            projectPath={projectPath}
            currentFile={currentFile}
          />
        )}

        {activeTab === "edit" && (
          <div className="edit-workspace">
            <div className="edit-form">
              <h3>AI Code Edit</h3>

              <textarea
                value={instruction}
                onChange={(e) =>
                  setInstruction(
                    e.target.value
                  )
                }
                placeholder="Describe the code change..."
                rows={5}
              />

              <button
                onClick={
                  handleGenerate
                }
                disabled={
                  loading ||
                  !currentFile
                }
              >
                {loading
                  ? "Generating..."
                  : "Generate Changes"}
              </button>
            </div>

            <EditPreview
              originalContent={
                currentFile?.content ??
                ""
              }
              result={result}
              loading={loading}
              error={error}
              onAccept={
                handleAccept
              }
              onReject={
                handleReject
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}