import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { Command } from "../../types/command";

import { fuzzySearchCommands } from "../../utils/fuzzySearch";

import CommandItem from "./CommandItem";

import "./CommandPalette.css";

interface Props {
  open: boolean;
  commands: Command[];
  onClose(): void;
}

export default function CommandPalette({
  open,
  commands,
  onClose,
}: Props) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filtered = useMemo(() => {
    return fuzzySearchCommands(commands, query).filter(
      (command) =>
        command.isVisible?.() !== false
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(
        Math.max(filtered.length - 1, 0)
      );
    }
  }, [filtered, selectedIndex]);

  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [selectedIndex]);

  const executeSelected = () => {
    const command = filtered[selectedIndex];

    if (!command) {
      return;
    }

    if (command.isEnabled?.() === false) {
      return;
    }

    command.action();
    onClose();
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          Math.min(prev + 1, filtered.length - 1)
        );
        break;

      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) =>
          Math.max(prev - 1, 0)
        );
        break;

      case "Enter":
        e.preventDefault();
        executeSelected();
        break;

      case "Escape":
        e.preventDefault();
        onClose();
        break;
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="command-overlay"
      onClick={onClose}
    >
      <div
        className="command-palette"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          className="command-search"
          placeholder="Type a command..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          onKeyDown={handleKeyDown}
        />

        <div className="command-list">
          {filtered.length === 0 ? (
            <div className="command-empty">
              No commands found
            </div>
          ) : (
            filtered.map((command, index) => (
              <div
                key={command.id}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                onMouseEnter={() =>
                  setSelectedIndex(index)
                }
              >
                <CommandItem
                  command={command}
                  selected={
                    index === selectedIndex
                  }
                  onSelect={() => {
                    if (
                      command.isEnabled?.() === false
                    ) {
                      return;
                    }

                    command.action();
                    onClose();
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}