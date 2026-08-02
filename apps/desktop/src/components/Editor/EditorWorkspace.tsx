import "./EditorWorkspace.css";

import type { EditorTab } from "../../types/editor";
import type { Diagnostic } from "../../types/diagnostics";
import type { useEditorNavigation } from "../../hooks/useEditorNavigation";

import Breadcrumbs from "./Breadcrumbs";
import EditorTabs from "./EditorTabs";
import FileViewer from "./FileViewer";

interface EditorWorkspaceProps {
  tabs: EditorTab[];
  activeTabIndex: number;

  onSelectTab(index: number): void;
  onCloseTab(index: number): void;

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

  onExplain?(): void;

  onReview?(): void;

  onRefactor?(): void;

  onGenerateTests?(): void;

  onGenerateDocs?(): void;

  onSave?(): void;
}

export default function EditorWorkspace({
  tabs,
  activeTabIndex,
  onSelectTab,
  onCloseTab,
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
}: EditorWorkspaceProps) {
  const activeTab =
    activeTabIndex >= 0
      ? tabs[activeTabIndex]
      : undefined;

  return (
    <div className="editor-workspace">
      <EditorTabs
        tabs={tabs}
        activeIndex={activeTabIndex}
        onSelect={onSelectTab}
        onClose={onCloseTab}
      />

      <Breadcrumbs
        relativePath={
          activeTab?.file.relativePath
        }
      />

      <div className="editor-workspace-content">
        <FileViewer
          fileName={fileName}
          filePath={filePath}
          relativePath={relativePath}
          content={content}
          readOnly={readOnly}
          onContentChange={onContentChange}
          onDiagnosticsChange={
            onDiagnosticsChange
          }
          navigation={navigation}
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
      </div>
    </div>
  );
}