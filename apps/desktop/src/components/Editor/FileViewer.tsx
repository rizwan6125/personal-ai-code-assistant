import MonacoEditor from "./MonacoEditor";
import EditorToolbar from "./EditorToolbar";

import type {
  DefinitionLocation,
} from "@personal-ai/shared";

import type {
  Diagnostic,
} from "../../types/diagnostics";

import type {
  useEditorNavigation,
} from "../../hooks/useEditorNavigation";

import "./FileViewer.css";

interface FileViewerProps {
  fileName: string;
  filePath: string;
  relativePath: string;
  content: string;

  readOnly?: boolean;

  onContentChange?(
    content: string
  ): void;

  onDiagnosticsChange?(
    diagnostics: Diagnostic[]
  ): void;

  onDefinition?(
    definition: DefinitionLocation
  ): Promise<void>;

  navigation?: ReturnType<
    typeof useEditorNavigation
  >;

  onExplain?(): void;

  onReview?(): void;

  onRefactor?(): void;

  onGenerateTests?(): void;

  onGenerateDocs?(): void;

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

  onExplain,
  onReview,
  onRefactor,
  onGenerateTests,
  onGenerateDocs,

  onSave,
}: FileViewerProps) {
  async function handleCopy() {
    if (!content.trim()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        content
      );
    } catch (error) {
      console.error(
        "Failed to copy file contents:",
        error
      );
    }
  }

  if (!fileName) {
    return (
      <div className="file-viewer empty">
        <p>
          Select a file from the Explorer
        </p>
      </div>
    );
  }

  return (
    <div className="file-viewer">
      <EditorToolbar
        fileName={fileName}
        hasFile={true}
        onCopy={handleCopy}
        onExplain={onExplain}
        onReview={onReview}
        onRefactor={onRefactor}
        onGenerateTests={
          onGenerateTests
        }
        onGenerateDocs={
          onGenerateDocs
        }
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