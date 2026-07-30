import { useState } from "react";

import "./SearchBar.css";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({
  onSearch,
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = event.target.value;

    setQuery(value);
    onSearch(value);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Escape") {
      setQuery("");
      onSearch("");
    }
  }

  return (
    <div className="search-container">
      <span
        className="search-icon"
        aria-hidden="true"
      >
        🔍
      </span>

      <input
        className="search-bar"
        type="text"
        value={query}
        placeholder="Search files..."
        autoComplete="off"
        spellCheck={false}
        aria-label="Search project files"
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}