import { useEffect } from "react";

import type { FileNode } from "@personal-ai/shared";

import { fileSyncService } from "../services/FileSyncService";

interface UseLiveFileSyncProps {
  tabs: {
    file: FileNode;
    dirty: boolean;
  }[];

  reloadFile(
    file: FileNode
  ): Promise<void>;
}

export function useLiveFileSync({
  tabs,
  reloadFile,
}: UseLiveFileSyncProps) {

    console.log("Rendering LiveFileSync");
  useEffect(() => {
  console.log("🟢 LiveFileSync mounted");

  const unsubscribe =
    fileSyncService.subscribe(async (event) => {
      console.log("📄 LiveFileSync Event", event);

      if (event.type !== "changed") {
        return;
      }

      const tab = tabs.find(
        (tab) => tab.file.path === event.path
      );

      if (!tab || tab.dirty) {
        return;
      }

      await reloadFile(tab.file);
    });

  return () => {
    console.log("🔴 LiveFileSync unmounted");
    unsubscribe();
  };
}, [tabs, reloadFile]);
}