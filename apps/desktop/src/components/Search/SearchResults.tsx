import type { SearchResult } from "../../types/SearchResult";

interface SearchResultsProps {
  results: SearchResult[];
  onSelect: (file: SearchResult) => void;
}

function SearchResults({
  results,
  onSelect,
}: SearchResultsProps) {
  return (
    <div className="search-results">
      {results.map((result) => (
        <div
          key={result.path}
          className="search-result"
          onClick={() => onSelect(result)}
        >
          <div className="search-name">
            {result.name}
          </div>

          <div className="search-path">
            {result.relativePath}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SearchResults;