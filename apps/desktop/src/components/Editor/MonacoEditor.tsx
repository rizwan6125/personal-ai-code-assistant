import Editor, {
  type OnMount,
} from "@monaco-editor/react";

import type * as Monaco from "monaco-editor";

import { useTheme } from "../../context/ThemeContext";

import type { Diagnostic } from "../../types/diagnostics";

import { registerLanguageProviders } from "../../editor/registerLanguageProviders";
import { LanguageServiceManager } from "../../editor/LanguageServiceManager";
import { navigationService } from "../../editor/NavigationService";

interface MonacoEditorProps {
  fileName: string;
  filePath: string;
  relativePath: string;
  content: string;

  readOnly?: boolean;

  onChange?(value: string): void;

  onDiagnosticsChange?(
    diagnostics: Diagnostic[]
  ): void;

  navigation?: {
    registerEditor(
      filePath: string,
      editor: Monaco.editor.IStandaloneCodeEditor
    ): void;

    unregisterEditor(
      filePath: string
    ): void;
  };
}

export default function MonacoEditor({
  fileName,
  filePath,
  relativePath,
  content,
  readOnly = true,
  onChange,
  onDiagnosticsChange,
  navigation,
}: MonacoEditorProps) {
  const { theme } = useTheme();

  const editorPath = `file:///${filePath.replace(
    /\\/g,
    "/"
  )}`;

  const handleMount: OnMount = (
    editor,
    monaco
  ) => {
    navigation?.registerEditor(
      filePath,
      editor
    );

    registerLanguageProviders(monaco);

    const goToDefinition = async (
      model: Monaco.editor.ITextModel,
      position: Monaco.Position
    ) => {
      const definition =
        await LanguageServiceManager
          .getInstance()
          .provideDefinition(
            model,
            position
          );

      if (!definition) {
        return;
      }

      await navigationService.navigate(
        definition
      );
    };

    editor.addAction({
      id: "test-f12",

      label: "Go To Definition",

      keybindings: [
        monaco.KeyCode.F12,
      ],

      run: async () => {
        const model =
          editor.getModel();

        const position =
          editor.getPosition();

        if (
          !model ||
          !position
        ) {
          return;
        }

        await goToDefinition(
          model,
          position
        );
      },
    });

    editor.onMouseDown(
      async (e) => {
        if (!e.event.ctrlKey) {
          return;
        }

        if (
          e.target.type !==
          monaco.editor
            .MouseTargetType
            .CONTENT_TEXT
        ) {
          return;
        }

        const position =
          e.target.position;

        if (!position) {
          return;
        }

        const model =
          editor.getModel();

        if (!model) {
          return;
        }

        await goToDefinition(
          model,
          position
        );

        e.event.preventDefault();
        e.event.stopPropagation();
      }
    );

    const updateMarkers = () => {
      const model =
        editor.getModel();

      if (!model) {
        return;
      }

      const markers =
        monaco.editor.getModelMarkers(
          {
            resource: model.uri,
          }
        );

      const diagnostics: Diagnostic[] =
        markers.map(
          (
            marker: Monaco.editor.IMarker,
            index: number
          ) => ({
            id: `${index}`,

            severity:
              marker.severity ===
              monaco.MarkerSeverity.Error
                ? "error"
                : marker.severity ===
                  monaco.MarkerSeverity.Warning
                ? "warning"
                : "info",

            message:
              marker.message,

            filePath:
              model.uri.fsPath,

            relativePath,

            line:
              marker.startLineNumber,

            column:
              marker.startColumn,

            source:
              marker.source ??
              "Monaco",

            code:
              typeof marker.code ===
              "string"
                ? marker.code
                : String(
                    marker.code
                      ?.value ?? ""
                  ),
          })
        );

      onDiagnosticsChange?.(
        diagnostics
      );
    };

    updateMarkers();

    const disposable =
      monaco.editor.onDidChangeMarkers(
        updateMarkers
      );

    editor.onDidDispose(() => {
      disposable.dispose();

      navigation?.unregisterEditor(
        filePath
      );
    });
  };

  return (
    <Editor
      key={editorPath}
      path={editorPath}
      height="100%"
      language={getLanguage(fileName)}
      value={content}
      theme={
        theme === "dark"
          ? "vs-dark"
          : "vs"
      }
      onMount={handleMount}
      onChange={(value) =>
        onChange?.(value ?? "")
      }
      options={{
        readOnly,
        automaticLayout: true,

        minimap: {
          enabled: true,
        },

        fontSize: 14,

        fontFamily:
          "'JetBrains Mono', Consolas, 'Courier New', monospace",

        lineHeight: 22,

        tabSize: 2,

        insertSpaces: true,

        detectIndentation: true,

        wordWrap: "off",

        lineNumbers: "on",

        glyphMargin: true,

        folding: true,

        bracketPairColorization: {
          enabled: true,
        },

        guides: {
          indentation: true,
          bracketPairs: true,
        },

        renderWhitespace:
          "selection",

        renderLineHighlight:
          "all",

        smoothScrolling: true,

        cursorBlinking:
          "smooth",

        cursorSmoothCaretAnimation:
          "on",

        scrollBeyondLastLine: false,

        stickyScroll: {
          enabled: true,
        },

        padding: {
          top: 12,
          bottom: 12,
        },

        scrollbar: {
          verticalScrollbarSize: 10,
          horizontalScrollbarSize: 10,
        },
      }}
    />
  );
}

function getLanguage(
  fileName: string
): string {
  if (fileName === "Dockerfile") {
    return "dockerfile";
  }

  const extension = fileName
    .split(".")
    .pop()
    ?.toLowerCase();

  switch (extension) {
    case "ts":
    case "tsx":
      return "typescript";

    case "js":
    case "jsx":
      return "javascript";

    case "json":
      return "json";

    case "html":
      return "html";

    case "css":
      return "css";

    case "scss":
      return "scss";

    case "md":
      return "markdown";

    case "java":
      return "java";

    case "cs":
      return "csharp";

    case "cpp":
      return "cpp";

    case "c":
      return "c";

    case "py":
      return "python";

    case "go":
      return "go";

    case "rs":
      return "rust";

    case "xml":
      return "xml";

    case "yaml":
    case "yml":
      return "yaml";

    case "sql":
      return "sql";

    case "sh":
      return "shell";

    case "dockerfile":
      return "dockerfile";

    default:
      return "plaintext";
  }
}