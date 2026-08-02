import { useEffect } from "react";

import { fileSyncService } from "../services/FileSyncService";

interface UseWorkspaceSyncProps {
  refreshTree(): Promise<void>;
}

export function useWorkspaceSync({
  refreshTree,
}: UseWorkspaceSyncProps) {
  useEffect(() => {
    console.log("🟢 WorkspaceSync mounted");

    const unsubscribe =
      fileSyncService.subscribe(async (event) => {
        console.log(
          "📡 Workspace Event:",
          event
        );

        await refreshTree();
      });

    return () => {
      console.log(
        "🔴 WorkspaceSync unmounted"
      );

      unsubscribe();
    };
  }, [refreshTree]);
}