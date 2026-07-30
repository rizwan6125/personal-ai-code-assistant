import type { EditorTab } from "../../types/editor";

import FileIcon from "../Common/FileIcon";

import "./EditorTabs.css";

interface EditorTabsProps {
  tabs: EditorTab[];
  activeIndex: number;
  onSelect(index: number): void;
  onClose(index: number): void;
}

export default function EditorTabs({
  tabs,
  activeIndex,
  onSelect,
  onClose,
}: EditorTabsProps) {
  if (tabs.length === 0) {
    return null;
  }

  return (
    <div className="editor-tabs">
      {tabs.map((tab, index) => (
        <button
          key={tab.file.path}
          type="button"
          className={`editor-tab ${
            index === activeIndex ? "active" : ""
          }`}
          onClick={() => onSelect(index)}
        >
          <span className="tab-title">
            <FileIcon
              file={tab.file}
              size={15}
            />

            {tab.dirty && (
              <span
                className="dirty-indicator"
                title="Unsaved changes"
              >
                ●
              </span>
            )}

            <span className="tab-name">
              {tab.file.name}
            </span>
          </span>

          <span
            className="tab-close"
            role="button"
            aria-label={`Close ${tab.file.name}`}
            onClick={(e) => {
              e.stopPropagation();
              onClose(index);
            }}
          >
            ×
          </span>
        </button>
      ))}
    </div>
  );
}