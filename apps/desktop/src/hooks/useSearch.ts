import { useState } from "react";

import type { SearchResult } from "@personal-ai/shared";

import { searchFiles } from "../services/api";

export function useSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);

  async function search(query: string) {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    try {
      setSearching(true);

      const response = await searchFiles(query);

      setResults(response);
    } catch (err) {
      console.error(err);
    } finally {
      setSearching(false);
    }
  }

  function clear() {
    setResults([]);
  }

  return {
    results,
    searching,
    search,
    clear,
  };
}