import type { SearchResult } from "../types/SearchResult";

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
  const response = await fetch(
    "http://localhost:3001/search",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Search failed.");
  }

  return response.json();
}