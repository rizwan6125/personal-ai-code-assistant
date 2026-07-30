import MonacoEditor from "./MonacoEditor";
import EditorToolbar from "./EditorToolbar";

import type { Diagnostic } from "../../types/diagnostics";
import type { useEditorNavigation } from "../../hooks/useEditorNavigation";

import "./FileViewer.css";

interface FileViewerProps {
  fileName: string;
  filePath: string;
  relativePath: string;
  content: string;

  readOnly?: boolean;

  onContentChange?(content: string): void;

  onDiagnosticsChange?(
    diagnostics: Diagnostic[]
  ): void;

  navigation?: ReturnType<
    typeof useEditorNavigation
  >;

  onReview?(): void;
  onRefactor?(): void;
  onSave?(): void;
}

export default function FileViewer({
  fileName,
  filePath,
  relativePath,
  content,
  readOnly = false,
  onContentChange,
  onDiagnosticsChange,
  navigation,
  onReview,
  onRefactor,
  onSave,
}: FileViewerProps) {
  async function handleCopy() {
    if (!content) {
      return;
    }

    try {
      await navigator.clipboard.writeText(content);
    } catch (error) {
      console.error(error);
    }
  }

  if (!fileName) {
    return (
      <div className="file-viewer empty">
        <p>Select a file from the Explorer</p>
      </div>
    );
  }

  return (
    <div className="file-viewer">
      <EditorToolbar
        fileName={fileName}
        hasFile={true}
        onCopy={handleCopy}
        onReview={onReview}
        onRefactor={onRefactor}
        onSave={onSave}
      />

      <div
        className="editor-container"
        style={{
          height: "100%",
          minHeight: 0,
        }}
      >
        <MonacoEditor
          key={filePath}
          fileName={fileName}
          filePath={filePath}
          relativePath={relativePath}
          content={content}
          readOnly={readOnly}
          onChange={onContentChange}
          onDiagnosticsChange={
            onDiagnosticsChange
          }
          navigation={navigation}
        />
      </div>
    </div>
  );
}