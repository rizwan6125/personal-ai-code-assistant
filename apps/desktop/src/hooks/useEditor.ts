import { useEffect, useState } from "react";

import type { FileNode } from "@personal-ai/shared";
import type { EditorTab } from "../types/editor";

import { workspaceManager } from "../services/workspace/WorkspaceManager";

export function useEditor() {
  const [tabs, setTabs] = useState<EditorTab[]>([]);
  const [activeTabIndex, setActiveTabIndex] =
    useState(-1);

  console.log("================================");
  console.log("useEditor()");
  console.log(
    "Active Index:",
    activeTabIndex
  );
  console.log(
    "Tabs:",
    tabs.map((t) => t.file.path)
  );
  console.log(
    "Active File:",
    tabs[activeTabIndex]?.file.path
  );
  console.log("================================");

  function findTab(path: string): number {
    return tabs.findIndex(
      (tab) => tab.file.path === path
    );
  }

  function isFileOpen(path: string): boolean {
    return findTab(path) >= 0;
  }

  function activateTab(index: number) {
    setActiveTabIndex(index);
  }

  function openTab(
    file: FileNode,
    content: string
  ) {
    console.log("================================");
    console.log("OPEN TAB");
    console.log(file.path);
    console.log("================================");

    setTabs((prev) => {
      const existingIndex =
        prev.findIndex(
          (tab) =>
            tab.file.path === file.path
        );

      if (existingIndex >= 0) {
        console.log(
          "Already open at:",
          existingIndex
        );

        const updated = [...prev];
        const existingTab =
          updated[existingIndex];

        // Refresh content only if there are no
        // unsaved changes.
        if (!existingTab.dirty) {
          updated[existingIndex] = {
            ...existingTab,
            file,
            content,
          };
        }

        activateTab(existingIndex);

        return updated;
      }

      const updated = [
        ...prev,
        {
          file,
          content,
          dirty: false,
        },
      ];

      console.log(
        "Opening new tab:",
        updated.length - 1
      );

      activateTab(updated.length - 1);

      return updated;
    });
  }

  function refreshTab(
  path: string,
  content: string
) {
  setTabs((prev) =>
    prev.map((tab) => {
      if (tab.file.path !== path) {
        return tab;
      }

      // Never overwrite unsaved changes
      if (tab.dirty) {
        return tab;
      }

      return {
        ...tab,
        content,
      };
    })
  );
}

  function closeTab(index: number) {
    const updatedTabs = tabs.filter(
      (_, i) => i !== index
    );

    setTabs(updatedTabs);

    if (updatedTabs.length === 0) {
      activateTab(-1);
      return;
    }

    if (index === activeTabIndex) {
      activateTab(
        Math.max(0, index - 1)
      );
    } else if (
      index < activeTabIndex
    ) {
      activateTab(
        activeTabIndex - 1
      );
    }
  }

  function selectTab(index: number) {
    console.log("SELECT TAB INDEX");
    console.log(index);

    activateTab(index);
  }

  function selectFile(path: string) {
    console.log("================================");
    console.log("SELECT FILE");
    console.log(path);

    const index = findTab(path);

    console.log("Found index:", index);
    console.log("================================");

    if (index >= 0) {
      activateTab(index);
    }
  }

  function setContent(content: string) {
    if (activeTabIndex < 0) {
      return;
    }

    setTabs((prev) =>
      prev.map((tab, index) =>
        index === activeTabIndex
          ? {
              ...tab,
              content,
              dirty: true,
            }
          : tab
      )
    );
  }

  function markSaved() {
    if (activeTabIndex < 0) {
      return;
    }

    setTabs((prev) =>
      prev.map((tab, index) =>
        index === activeTabIndex
          ? {
              ...tab,
              dirty: false,
            }
          : tab
      )
    );
  }

  function getContent(): string {
    if (activeTabIndex < 0) {
      return "";
    }

    return tabs[activeTabIndex].content;
  }

  function applyContent(
    previous: string,
    next: string
  ) {
    setContent(next);

    return () => {
      setContent(previous);
    };
  }

  function clearTabs() {
    setTabs([]);
    activateTab(-1);
  }

  useEffect(() => {
  workspaceManager.saveWorkspace({
    openTabs: tabs.map((tab) => ({
      path: tab.file.path,
      relativePath: tab.file.relativePath,
    })),
    activeTab: activeTabIndex,
  });
}, [tabs, activeTabIndex]);

  return {
    tabs,
    activeTabIndex,

    openTab,
    refreshTab,
    
    closeTab,
    selectTab,
    selectFile,

    findTab,
    isFileOpen,

    setContent,
    getContent,
    applyContent,

    markSaved,

    clearTabs,
  };
}