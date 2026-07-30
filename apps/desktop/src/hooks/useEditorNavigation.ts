import { useRef } from "react";
import type * as Monaco from "monaco-editor";

export interface EditorLocation {
  filePath: string;
  line: number;
  column: number;
}

export interface EditorOffsetLocation {
  filePath: string;
  offset: number;
}

export function useEditorNavigation() {
  const editors = useRef(
    new Map<
      string,
      Monaco.editor.IStandaloneCodeEditor
    >()
  );

  const waiters = useRef(
    new Map<string, (() => void)[]>()
  );

  function registerEditor(
    filePath: string,
    editor: Monaco.editor.IStandaloneCodeEditor
  ) {
    editors.current.set(filePath, editor);
console.log("REGISTER EDITOR:", filePath);
    const pending =
      waiters.current.get(filePath);

    if (pending) {
      pending.forEach((resolve) =>
        resolve()
      );

      waiters.current.delete(filePath);
    }
  }

  function unregisterEditor(
    filePath: string
  ) {
    editors.current.delete(filePath);
  }

  function hasEditor(
    filePath: string
  ) {
    return editors.current.has(filePath);
  }

  function waitForEditor(filePath: string) {
  console.log("waitForEditor:", filePath);
  console.log(
    "Registered:",
    [...editors.current.keys()]
  );

  if (hasEditor(filePath)) {
    console.log("Editor already exists");
    return Promise.resolve();
  }

  console.log("Waiting for editor...");

  return new Promise<void>((resolve) => {
    const pending =
      waiters.current.get(filePath) ?? [];

    pending.push(resolve);

    waiters.current.set(filePath, pending);
  });
}

  function goToLocation({
    filePath,
    line,
    column,
  }: EditorLocation) {
    const editor =
      editors.current.get(filePath);

    if (!editor) {
      return false;
    }

    editor.focus();

    editor.revealPositionInCenter({
      lineNumber: line,
      column,
    });

    editor.setPosition({
      lineNumber: line,
      column,
    });

    return true;
  }

  function goToOffset({
  filePath,
  offset,
}: EditorOffsetLocation) {
  const editor = editors.current.get(filePath);

  if (!editor) {
    return false;
  }

  const model = editor.getModel();

  if (!model) {
    return false;
  }

  const position = model.getPositionAt(offset);

  requestAnimationFrame(() => {
    editor.focus();

    editor.setPosition(position);

    editor.revealPositionInCenter(position);

    editor.setScrollPosition({
      scrollTop: editor.getTopForLineNumber(
        position.lineNumber
      ),
    });

    console.log(
      "✅ Navigated to",
      position.lineNumber,
      position.column
    );
  });

  return true;
}

  return {
    registerEditor,
    unregisterEditor,
    hasEditor,
    waitForEditor,
    goToLocation,
    goToOffset,
  };
}