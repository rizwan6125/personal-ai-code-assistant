import { useMemo } from "react";

import type { Command } from "../types/command";

interface UseAppCommandsProps {
  activeTabIndex: number;

  onSave(): void;

  onScan(): void;

  onToggleTheme(): void;

  onCloseTab(index: number): void;

  onReview(): void;

  onRefactor(): void;
}

export function useAppCommands({
  activeTabIndex,
  onSave,
  onScan,
  onToggleTheme,
  onCloseTab,
  onReview,
  onRefactor,
}: UseAppCommandsProps) {
  return useMemo<Command[]>(
    () => [
      {
        id: "save",
        title: "Save File",
        description: "Save the current file",
        category: "File",
        shortcut: "Ctrl+S",
        icon: "save",
        keywords: ["save", "write", "editor"],
        action: onSave,
      },

      {
        id: "scan",
        title: "Scan Project",
        description: "Scan the current workspace",
        category: "Workspace",
        icon: "scan",
        keywords: ["scan", "index", "workspace", "project"],
        action: onScan,
      },

      {
        id: "theme",
        title: "Toggle Theme",
        description: "Switch between Light and Dark mode",
        category: "Appearance",
        shortcut: "Ctrl+Shift+T",
        icon: "theme",
        keywords: ["theme", "dark", "light", "appearance"],
        action: onToggleTheme,
      },

      {
        id: "close-tab",
        title: "Close Current Tab",
        description: "Close the active editor tab",
        category: "Editor",
        shortcut: "Ctrl+W",
        icon: "close",
        keywords: ["close", "tab", "editor"],
        isEnabled: () => activeTabIndex >= 0,
        action: () => {
          if (activeTabIndex >= 0) {
            onCloseTab(activeTabIndex);
          }
        },
      },

      {
        id: "review",
        title: "Review Current File",
        description: "Review the current file with AI",
        category: "AI",
        icon: "review",
        keywords: ["review", "analyse", "inspect", "ai"],
        action: onReview,
      },

      {
        id: "refactor",
        title: "Refactor Current File",
        description: "Refactor the current file using AI",
        category: "AI",
        icon: "refactor",
        keywords: ["refactor", "rewrite", "improve", "ai"],
        action: onRefactor,
      },
    ],
    [
      activeTabIndex,
      onSave,
      onScan,
      onToggleTheme,
      onCloseTab,
      onReview,
      onRefactor,
    ]
  );
}