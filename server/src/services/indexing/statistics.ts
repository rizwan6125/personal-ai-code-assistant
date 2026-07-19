import type { ProjectStats } from "@personal-ai/shared";

import { ProjectIndex } from "./ProjectIndex";

export function generateProjectStats(
  index: ProjectIndex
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