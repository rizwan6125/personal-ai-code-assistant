import { useCallback, useEffect, useState } from "react";

import type {
  FileNode,
} from "@personal-ai/shared";

import type {
  EditorLocation,
} from "./useEditorNavigation";

interface UseNavigationControllerProps {
  navigation: {
    hasEditor(filePath: string): boolean;

    goToLocation(
      location: EditorLocation
    ): boolean;
  };

  openFile(
    node: FileNode
  ): Promise<void>;
}

export function useNavigationController({
  navigation,
  openFile,
}: UseNavigationControllerProps) {
  const [
    pendingNavigation,
    setPendingNavigation,
  ] = useState<EditorLocation | null>(
    null
  );

  const navigate = useCallback(
    async (
      file: FileNode,
      location: Omit<
        EditorLocation,
        "filePath"
      >
    ) => {
      const target: EditorLocation = {
        filePath: file.relativePath,
        line: location.line,
        column: location.column,
      };

      if (
        navigation.hasEditor(
          target.filePath
        )
      ) {
        navigation.goToLocation(
          target
        );

        return;
      }

      setPendingNavigation(target);

      await openFile(file);
    },
    [navigation, openFile]
  );

  useEffect(() => {
    if (!pendingNavigation) {
      return;
    }

    if (
      navigation.hasEditor(
        pendingNavigation.filePath
      )
    ) {
      navigation.goToLocation(
        pendingNavigation
      );

      setPendingNavigation(null);
    }
  }, [
    pendingNavigation,
    navigation,
  ]);

  return {
    navigate,
  };
}