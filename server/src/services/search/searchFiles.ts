import { SearchResult } from "../../types/SearchResult";

import { ProjectIndex } from "../indexing";

/**
 * Search files inside the project index.
 */
export function searchFiles(
  index: ProjectIndex,
  query: string
): SearchResult[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return index
    .getAll()
    .filter((file) => {
      return (
        file.name.toLowerCase().includes(normalizedQuery) ||
        file.relativePath.toLowerCase().includes(normalizedQuery) ||
        file.extension.toLowerCase().includes(normalizedQuery)
      );
    })
    .map((file) => ({
      path: file.path,
      relativePath: file.relativePath,
      name: file.name,
      extension: file.extension,
    }));
}