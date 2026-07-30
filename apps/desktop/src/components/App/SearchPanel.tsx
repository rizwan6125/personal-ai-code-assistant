import SearchBar from "../Search/SearchBar";
import SearchResults from "../Search/SearchResults";

import type { SearchResult } from "@personal-ai/shared";

import "./SearchPanel.css";

interface SearchPanelProps {
  results: SearchResult[];
  onSearch: (query: string) => void;
  onSelect: (result: SearchResult) => void;
}

export default function SearchPanel({
  results,
  onSearch,
  onSelect,
}: SearchPanelProps) {
  return (
    <div className="search-panel">
      <SearchBar onSearch={onSearch} />

      <SearchResults
        results={results}
        onSelect={onSelect}
      />
    </div>
  );
}