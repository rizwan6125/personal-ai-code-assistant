import { AI_CONTEXT_CONFIG } from "../../config/aiContext";

/**
 * Set of supported source file extensions.
 */
const SUPPORTED_EXTENSIONS = new Set<string>(
  AI_CONTEXT_CONFIG.SUPPORTED_EXTENSIONS
);

/**
 * Checks whether a file extension is supported for AI context generation.
 */
export function isSupportedFile(extension: string): boolean {
  const normalizedExtension = extension
    .replace(".", "")
    .toLowerCase();

  return SUPPORTED_EXTENSIONS.has(normalizedExtension);
}