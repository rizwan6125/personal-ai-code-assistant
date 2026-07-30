import { useState } from "react";

import {
  indexProject,
  scanProject,
} from "../services/api";

import type { FileNode } from "@personal-ai/shared";

/**
 * Controls the currently opened workspace.
 */
export function useWorkspace() {
  const [projectPath, setProjectPath] =
    useState("");

  const [tree, setTree] =
    useState<FileNode | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [status, setStatus] =
    useState("Ready");

  const [error, setError] =
    useState("");

  async function scan() {
    if (!projectPath.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      setStatus("Scanning project...");

      const result =
        await scanProject(projectPath);

      setStatus("Indexing project...");

      await indexProject(projectPath);

      setTree(result);

      setStatus("AI Ready ✅");
    } catch (err) {
      console.error(err);

      setError("Failed to scan project.");

      setStatus("Failed");
    } finally {
      setLoading(false);
    }
  }

  return {
    projectPath,
    setProjectPath,

    tree,

    loading,

    status,

    error,

    scan,

    setTree,

    setStatus,

    setError,
  };
}