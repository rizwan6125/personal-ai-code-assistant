import type { SearchResult } from "../types/SearchResult";
import type { SearchMatch } from "../types/SearchMatch";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function scanProject(projectPath: string) {
  const response = await fetch(`${API_BASE_URL}/scan`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      path: projectPath,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message ?? "Failed to scan project.");
  }

  return data;
}

export async function indexProject(projectPath: string) {
  const response = await fetch(`${API_BASE_URL}/index`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      path: projectPath,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message ?? "Failed to index project.");
  }

  return data;
}

export async function readFile(filePath: string) {
  const response = await fetch(`${API_BASE_URL}/file`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      path: filePath,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message ?? "Failed to read file.");
  }

  return data;
}

export async function searchFiles(
  query: string
): Promise<SearchResult[]> {
  const response = await fetch(`${API_BASE_URL}/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message ?? "Search failed.");
  }

  return data;
}

/**
 * Performs semantic search using vector embeddings.
 */
export async function semanticSearch(
  query: string,
  limit = 10
): Promise<{
  query: string;
  total: number;
  results: SearchMatch[];
}> {
  const response = await fetch(
    `${API_BASE_URL}/embeddings/search`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        limit,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ?? "Semantic search failed."
    );
  }

  return data;
}