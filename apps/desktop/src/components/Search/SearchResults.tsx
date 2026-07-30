import "./SearchResults.css";

import { FileType } from "@personal-ai/shared";
import type { SearchResult } from "@personal-ai/shared";

import FileIcon from "../Common/FileIcon";

interface SearchResultsProps {
  results: SearchResult[];
  onSelect: (file: SearchResult) => void;
}

export default function SearchResults({
  results,
  onSelect,
}: SearchResultsProps) {
  if (results.length === 0) {
    return null;
  }

  return (
    <div className="search-results">
      {results.map((result) => (
        <div
          key={result.path}
          className="search-result"
          onClick={() => onSelect(result)}
        >
          <div className="search-name">
            <FileIcon
              file={{
                name: result.name,
                type: FileType.FILE,
              }}
              size={16}
            />

            <span>{result.name}</span>
          </div>

          <div className="search-path">
            {result.relativePath}
          </div>
        </div>
      ))}
    </div>
  );
}