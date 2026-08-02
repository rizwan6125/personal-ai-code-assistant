import { useCallback } from "react";

import {
  readFile,
  saveFile,
} from "../services/api";

import { FileType } from "@personal-ai/shared";

import type {
  FileNode,
  SearchResult,
} from "@personal-ai/shared";

interface UseFileActionsProps {
  selectedFile: FileNode | null;

  getContent(): string;

  markSaved(): void;

  openTab(
    node: FileNode,
    content: string
  ): void;

  refreshTab(
    path: string,
    content: string
  ): void;

  applyContent(
    oldContent: string,
    newContent: string
  ): () => void;

  setStatus(message: string): void;

  setError(message: string): void;
}

export function useFileActions({
  selectedFile,
  getContent,
  markSaved,
  openTab,
  refreshTab,
  applyContent,
  setStatus,
  setError,
}: UseFileActionsProps) {
  async function openFile(
    node: FileNode
  ) {
    try {
      const result =
        await readFile(node.path);

      openTab(node, result.content);
    } catch (err) {
      console.error(err);
    }
  }

  async function reloadFile(
    node: FileNode
  ) {
    try {
      const result =
        await readFile(node.path);

      refreshTab(
        node.path,
        result.content
      );
    } catch (err) {
      console.error(err);
    }
  }

  async function openSearchResult(
    result: SearchResult
  ) {
    try {
      const node: FileNode = {
        name: result.name,
        path: result.path,
        relativePath:
          result.relativePath,
        type: FileType.FILE,
      };

      const response =
        await readFile(result.path);

      openTab(node, response.content);
    } catch (err) {
      console.error(err);
    }
  }

  const saveCurrentFile =
    useCallback(async () => {
      if (!selectedFile) {
        return false;
      }

      try {
        await saveFile(
          selectedFile.path,
          getContent()
        );

        markSaved();

        setStatus("File saved ✅");

        return true;
      } catch (err) {
        console.error(err);

        setError(
          "Failed to save file."
        );

        setStatus("Save failed");

        return false;
      }
    }, [
      selectedFile,
      getContent,
      markSaved,
      setStatus,
      setError,
    ]);

  async function applyPreview(
    preview: string
  ) {
    const rollback =
      applyContent(
        getContent(),
        preview
      );

    try {
      const saved =
        await saveCurrentFile();

      if (saved) {
        setStatus(
          "AI changes saved ✅"
        );
      }
    } catch (err) {
      rollback();

      console.error(err);

      setError(
        "Failed to save AI changes."
      );

      setStatus("Save failed");
    }
  }

  return {
    openFile,
    reloadFile,
    openSearchResult,
    saveCurrentFile,
    applyPreview,
  };
}