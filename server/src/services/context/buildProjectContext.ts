import path from "path";

import { ProjectIndex } from "../indexing";
import type { AIContext } from "@personal-ai/shared";

import { AI_CONTEXT_CONFIG } from "../../config/aiContext";

import { buildFileContext } from "./buildFileContext";
import { isSupportedFile } from "./isSupportedFile";

/**
 * Builds an AI-ready context for the entire project.
 */
export async function buildProjectContext(
  projectPath: string,
  projectIndex: ProjectIndex
): Promise<AIContext> {
  // Filter supported source files
  const indexedFiles = projectIndex
    .getAll()
    .filter((file) => isSupportedFile(file.extension))
    .filter((file) => file.size <= AI_CONTEXT_CONFIG.MAX_FILE_SIZE);

  // Build AI context for each file
  const files = await Promise.all(
    indexedFiles.map(buildFileContext)
  );

  // Calculate total processed size
  const totalSize = indexedFiles.reduce(
    (sum, file) => sum + file.size,
    0
  );

  return {
    projectName: path.basename(projectPath),
    projectPath,
    generatedAt: new Date().toISOString(),
    totalFiles: files.length,
    totalSize,
    files,
  };
}