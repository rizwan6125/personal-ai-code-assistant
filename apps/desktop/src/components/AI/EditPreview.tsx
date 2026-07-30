import "./EditPreview.css";

import DiffViewer from "./DiffViewer";

import type { EditResult } from "../../services/api";

interface EditPreviewProps {
  originalContent: string;
  result: EditResult | null;
  loading: boolean;
  error?: string;
  onAccept?: () => void;
  onReject?: () => void;
}

/**
 * Displays an AI-generated edit preview.
 */
export default function EditPreview({
  originalContent,
  result,
  loading,
  error,
  onAccept,
  onReject,
}: EditPreviewProps) {
  if (loading) {
    return (
      <div className="edit-preview loading">
        <h3>Generating AI edits...</h3>
        <p>Please wait while the assistant prepares your changes.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="edit-preview error">
        <h3>Something went wrong</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="edit-preview empty">
        <h3>No Preview Available</h3>

        <p>
          Ask the AI to edit your current file to see a preview
          here before applying the changes.
        </p>
      </div>
    );
  }

  return (
    <div className="edit-preview">
      <h3>AI Edit Preview</h3>

      <DiffViewer
        original={originalContent}
        modified={result.preview}
      />

      <div className="edit-preview-actions">
        <button
          type="button"
          onClick={onAccept}
        >
          ✓ Accept Changes
        </button>

        <button
          type="button"
          onClick={onReject}
        >
          ✕ Reject
        </button>
      </div>
    </div>
  );
}