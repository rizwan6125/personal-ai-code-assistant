import { useState } from "react";

import EditPreview from "./EditPreview";

import { useEdit } from "../../hooks/useEdit";

interface CurrentFile {
  path: string;
  name: string;
  content: string;
}

interface AIEditWorkspaceProps {
  projectPath: string;

  currentFile?: CurrentFile;

  onApplyPreview?: (
    preview: string,
    file: CurrentFile
  ) => void;
}

export default function AIEditWorkspace({
  projectPath,
  currentFile,
  onApplyPreview,
}: AIEditWorkspaceProps) {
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
          onClick={handleGenerate}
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
          currentFile?.content ?? ""
        }
        result={result}
        loading={loading}
        error={error}
        onAccept={handleAccept}
        onReject={handleReject}
      />
    </div>
  );
}