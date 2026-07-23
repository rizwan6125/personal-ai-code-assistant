import { promises as fs } from "fs";

import type {
  IndexedFile,
  ContextFile,
} from "@personal-ai/shared";

import { detectLanguage } from "./detectLanguage";
import { chunkFile } from "./chunkFile";

/**
 * Builds the AI context for a single file.
 */
export async function buildFileContext(
  file: IndexedFile
): Promise<ContextFile> {
  // Read file contents
  const content = await fs.readFile(file.path, "utf-8");

  console.log("=================================");
console.log("Reading:", file.relativePath);
console.log("File Path:", file.path);
console.log("Content Length:", content.length);
console.log(
  "First 100 chars:",
  JSON.stringify(content.substring(0, 100))
);
console.log("=================================");

  // Detect programming language
  const language = detectLanguage(file.extension);

  // Split into AI-friendly chunks
  const chunks = chunkFile(content);

  return {
    path: file.path,
    relativePath: file.relativePath,
    name: file.name,
    extension: file.extension,
    language,
    size: file.size,
    lastModified: file.lastModified,
    chunks,
  };
}