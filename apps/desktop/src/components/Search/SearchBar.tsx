import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

function SearchBar({
  onSearch,
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = e.target.value;

    setQuery(value);

    onSearch(value);
  }

  return (
    <input
      type="text"
      placeholder="Search files..."
      value={query}
      onChange={handleChange}
    />
  );
}

export default SearchBar;