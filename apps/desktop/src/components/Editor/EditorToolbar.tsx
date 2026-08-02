import "./EditorToolbar.css";

interface EditorToolbarProps {
  fileName: string;

  hasFile: boolean;

  onCopy(): void;

  onExplain?(): void;

  onReview?(): void;

  onRefactor?(): void;

  onGenerateTests?(): void;

  onGenerateDocs?(): void;

  onSave?(): void;

  onFormat?(): void;
}

export default function EditorToolbar({
  fileName,
  hasFile,
  onCopy,
  onExplain,
  onReview,
  onRefactor,
  onGenerateTests,
  onGenerateDocs,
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
          aria-label="Copy file contents"
        >
          📋 Copy
        </button>

        <button
          type="button"
          onClick={onExplain}
          disabled={!hasFile || !onExplain}
          title="Explain this file"
          aria-label="Explain file"
        >
          ✨ Explain
        </button>

        <button
          type="button"
          onClick={onReview}
          disabled={!hasFile || !onReview}
          title="Review this file"
          aria-label="Review file"
        >
          🔍 Review
        </button>

        <button
          type="button"
          onClick={onRefactor}
          disabled={!hasFile || !onRefactor}
          title="Refactor this file"
          aria-label="Refactor file"
        >
          ♻️ Refactor
        </button>

        <button
          type="button"
          onClick={onGenerateTests}
          disabled={!hasFile || !onGenerateTests}
          title="Generate Unit Tests"
          aria-label="Generate unit tests"
        >
          🧪 Tests
        </button>

        <button
          type="button"
          onClick={onGenerateDocs}
          disabled={!hasFile || !onGenerateDocs}
          title="Generate Documentation"
          aria-label="Generate documentation"
        >
          📄 Docs
        </button>

        <button
          type="button"
          onClick={onFormat}
          disabled
          title="Coming Soon"
          aria-label="Format file"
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
          aria-label="Save file"
        >
          💾 Save
        </button>
      </div>
    </div>
  );
}