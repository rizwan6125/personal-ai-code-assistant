import { useEffect, useMemo, useState } from "react";

import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

import { fuzzySearchCommands } from "../utils/fuzzySearch";

/**
 * Converts the project tree into a flat list of files.
 */
function flattenTree(
  node: FileNode
): FileNode[] {
  if (node.type === FileType.FILE) {
    return [node];
  }

  return (node.children ?? []).flatMap(
    flattenTree
  );
}

/**
 * Converts FileNodes into searchable command-like objects.
 * This allows us to reuse the fuzzy search engine.
 */
function searchFiles(
  files: FileNode[],
  query: string
): FileNode[] {
  const commands = files.map((file) => ({
    id: file.path,
    title: file.name,
    description: file.relativePath,
    category: "File",
    keywords: [
      file.relativePath,
      file.name,
    ],
    action() {},
  }));

  const ordered = fuzzySearchCommands(
    commands,
    query
  );

  return ordered
    .map((command) =>
      files.find(
        (file) => file.path === command.id
      )
    )
    .filter(
      (file): file is FileNode =>
        file !== undefined
    );
}

interface UseQuickOpenOptions {
  tree: FileNode | null;

  onOpen(file: FileNode): void;
}

export function useQuickOpen({
  tree,
  onOpen,
}: UseQuickOpenOptions) {
  const [open, setOpen] =
    useState(false);

  const [query, setQuery] =
    useState("");

  const [
    selectedIndex,
    setSelectedIndex,
  ] = useState(0);

  const files = useMemo(() => {
    if (!tree) {
      return [];
    }

    return flattenTree(tree);
  }, [tree]);

  const filtered = useMemo(() => {
    return searchFiles(files, query);
  }, [files, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [open]);

  function executeSelected() {
    const file = filtered[selectedIndex];

    if (!file) {
      return;
    }

    onOpen(file);

    setOpen(false);
  }

  return {
    open,
    setOpen,

    query,
    setQuery,

    selectedIndex,
    setSelectedIndex,

    filtered,

    executeSelected,
  };
}