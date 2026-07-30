import "./EditorToolbar.css";

interface EditorToolbarProps {
  fileName: string;
  hasFile: boolean;

  onCopy(): void;
  onReview?(): void;
  onRefactor?(): void;
  onSave?(): void;
  onFormat?(): void;
}

export default function EditorToolbar({
  fileName,
  hasFile,
  onCopy,
  onReview,
  onRefactor,
  onSave,
  onFormat,
}: EditorToolbarProps) {
  if (!hasFile) {
    return null;
  }

  return (
    <div className="file-header">
      <h3>{fileName}</h3>

      <div className="file-actions">
        <button
          type="button"
          onClick={onCopy}
        >
          📋 Copy
        </button>

        <button
          type="button"
          onClick={onReview}
        >
          🤖 Review
        </button>

        <button
          type="button"
          onClick={onRefactor}
        >
          ✨ Refactor
        </button>

        <button
          type="button"
          onClick={onFormat}
          disabled
          title="Coming Soon"
        >
          🎨 Format
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={!onSave}
          title={
            onSave
              ? "Save (Ctrl+S)"
              : "No file to save"
          }
        >
          💾 Save
        </button>
      </div>
    </div>
  );
}