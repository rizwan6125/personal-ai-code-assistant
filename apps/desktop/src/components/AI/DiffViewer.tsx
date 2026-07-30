interface DiffViewerProps {
  original: string;
  modified: string;
}

/**
 * Displays a simple line-by-line diff.
 *
 * Phase 29.1:
 * - Added lines
 * - Removed lines
 * - Unchanged lines
 *
 * Future:
 * - Syntax highlighting
 * - Side-by-side mode
 * - Patch grouping
 */
export default function DiffViewer({
  original,
  modified,
}: DiffViewerProps) {
  const originalLines =
    original.split("\n");

  const modifiedLines =
    modified.split("\n");

  const maxLines = Math.max(
    originalLines.length,
    modifiedLines.length
  );

  return (
    <div
      className="diff-viewer"
      style={{
        fontFamily: "monospace",
        fontSize: "0.9rem",
        border: "1px solid #444",
        borderRadius: 6,
        overflow: "auto",
        maxHeight: 400,
      }}
    >
      {Array.from({
        length: maxLines,
      }).map((_, index) => {
        const oldLine =
          originalLines[index] ?? "";

        const newLine =
          modifiedLines[index] ?? "";

        const changed =
          oldLine !== newLine;

        return (
          <div
            key={index}
            style={{
              display: "flex",
              whiteSpace: "pre-wrap",
              background: changed
                ? "#2d1f1f"
                : "transparent",
            }}
          >
            <div
              style={{
                width: 40,
                textAlign: "right",
                paddingRight: 10,
                opacity: 0.5,
              }}
            >
              {index + 1}
            </div>

            <div
              style={{
                flex: 1,
                color: changed
                  ? "#ffb4b4"
                  : "inherit",
              }}
            >
              {changed
                ? `- ${oldLine}\n+ ${newLine}`
                : `  ${oldLine}`}
            </div>
          </div>
        );
      })}
    </div>
  );
}