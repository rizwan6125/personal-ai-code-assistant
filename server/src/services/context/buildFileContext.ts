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
  const content = await fs.readFile(file.path, "utf-8");

  const language = detectLanguage(file.extension);

  const chunks = chunkFile(content);

  const searchableText = chunks
    .map((chunk) => chunk.content)
    .join(" ")
    .toLowerCase();

  return {
    path: file.path,
    relativePath: file.relativePath,
    name: file.name,
    extension: file.extension,
    language,
    size: file.size,
    lastModified: file.lastModified,
    chunks,
    searchableText,
  };
}