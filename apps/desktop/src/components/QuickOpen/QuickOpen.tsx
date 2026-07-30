import {
  useEffect,
  useRef,
} from "react";

import type { FileNode } from "@personal-ai/shared";

import "./QuickOpen.css";

interface QuickOpenProps {
  open: boolean;
  query: string;
  filtered: FileNode[];
  selectedIndex: number;

  onClose(): void;
  onQueryChange(query: string): void;
  onSelectedIndexChange(index: number): void;
  onExecute(): void;
}

export default function QuickOpen({
  open,
  query,
  filtered,
  selectedIndex,
  onClose,
  onQueryChange,
  onSelectedIndexChange,
  onExecute,
}: QuickOpenProps) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [selectedIndex]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="quick-open-overlay"
      onClick={onClose}
    >
      <div
        className="quick-open"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          className="quick-open-search"
          placeholder="Go to file..."
          value={query}
          onChange={(e) =>
            onQueryChange(e.target.value)
          }
          onKeyDown={(e) => {
            switch (e.key) {
              case "ArrowDown":
                e.preventDefault();

                onSelectedIndexChange(
                  Math.min(
                    selectedIndex + 1,
                    filtered.length - 1
                  )
                );
                break;

              case "ArrowUp":
                e.preventDefault();

                onSelectedIndexChange(
                  Math.max(
                    selectedIndex - 1,
                    0
                  )
                );
                break;

              case "Enter":
                e.preventDefault();
                onExecute();
                break;

              case "Escape":
                e.preventDefault();
                onClose();
                break;
            }
          }}
        />

        <div className="quick-open-list">
          {filtered.length === 0 ? (
            <div className="quick-open-empty">
              No matching files
            </div>
          ) : (
            filtered.map((file, index) => (
              <div
                key={file.path}
                ref={(element) => {
                  itemRefs.current[index] =
                    element;
                }}
                className={`quick-open-item ${
                  index === selectedIndex
                    ? "selected"
                    : ""
                }`}
                onMouseEnter={() =>
                  onSelectedIndexChange(index)
                }
                onClick={onExecute}
              >
                <div className="quick-open-name">
                  {file.name}
                </div>

                <div className="quick-open-path">
                  {file.relativePath}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}