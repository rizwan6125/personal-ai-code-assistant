import type { Command } from "../../types/command";

interface CommandItemProps {
  command: Command;
  selected?: boolean;
  onSelect: () => void;
}

export default function CommandItem({
  command,
  selected = false,
  onSelect,
}: CommandItemProps) {
  return (
    <button
      type="button"
      className={`command-item ${
        selected ? "selected" : ""
      }`}
      onClick={onSelect}
      onMouseDown={(e) => e.preventDefault()}
    >
      <div className="command-item-content">
        <div className="command-title">
          {command.title}
        </div>

        {command.description && (
          <div className="command-description">
            {command.description}
          </div>
        )}
      </div>

      {command.shortcut && (
        <span className="command-shortcut">
          {command.shortcut}
        </span>
      )}
    </button>
  );
}