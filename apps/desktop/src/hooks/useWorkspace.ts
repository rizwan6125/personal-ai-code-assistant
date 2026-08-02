import { useEffect, useRef, useState } from "react";

import {
  indexProject,
  scanProject,
} from "../services/api";

import { WorkspaceTreeMutator } from "../utils/WorkspaceTreeMutator";

import { workspaceManager } from "../services/workspace/WorkspaceManager";
import { workspaceTreeService } from "../services/workspace/WorkspaceTreeService";

import type { FileNode } from "@personal-ai/shared";

/**
 * Controls the currently opened workspace.
 */
export function useWorkspace() {
  const [projectPathState, setProjectPathState] =
    useState(
      workspaceManager.getWorkspace().projectPath
    );

  const [tree, setTree] =
    useState<FileNode | null>(
      workspaceTreeService.getTree()
    );

  const [loading, setLoading] =
    useState(false);

  const [status, setStatus] =
    useState("Ready");

  const [error, setError] =
    useState("");

  const restoredRef = useRef(false);

  /**
   * Keep React synchronized with the
   * central WorkspaceTreeService.
   */
  useEffect(() => {
    return workspaceTreeService.subscribe(
      setTree
    );
  }, []);

  function setProjectPath(path: string) {
    workspaceManager.saveWorkspace({
      projectPath: path,
    });

    setProjectPathState(path);
  }

  /**
   * Scan + Index workspace.
   */
  async function scan() {
    if (!projectPathState.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      setStatus("Scanning project...");

      const result =
        await scanProject(projectPathState);

      setStatus("Indexing project...");

      await indexProject(projectPathState);

      workspaceTreeService.setTree(result);

      console.log(
  "ROOT TREE",
  JSON.stringify(result, null, 2)
);

      setStatus("AI Ready ✅");
    } catch (err) {
      console.error(err);

      setError("Failed to scan project.");

      setStatus("Failed");
    } finally {
      setLoading(false);
    }
  }

  /**
   * Temporary implementation.
   *
   * Later this entire function
   * will disappear once we support
   * incremental updates.
   */
  async function refreshTree() {
    console.log("🌳 refreshTree()");

    if (!projectPathState.trim()) {
      return;
    }

    try {
      const result =
        await scanProject(projectPathState);

      console.log(
        "Tree received:",
        result
      );

      workspaceTreeService.setTree(result);

      console.log(
        "workspaceTreeService.setTree() called"
      );
    } catch (err) {
      console.error(err);
    }
  }

 

  return {
  projectPath: projectPathState,
  setProjectPath,

  tree,
  setTree,

  loading,

  status,
  setStatus,

  error,
  setError,

  scan,
  refreshTree,
};
}