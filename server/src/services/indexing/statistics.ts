import type { ProjectStats } from "@personal-ai/shared";

import { FileIndex } from "./FileIndex";

export function generateProjectStats(
  index: FileIndex
): ProjectStats {
  const extensions: Record<string, number> = {};

  for (const file of index.getAll()) {
    extensions[file.extension] =
      (extensions[file.extension] ?? 0) + 1;
  }

  return {
    files: index.size(),
    extensions,
  };
}