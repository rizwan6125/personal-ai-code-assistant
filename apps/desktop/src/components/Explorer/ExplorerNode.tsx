import { useEffect, useRef } from "react";

import type { FileNode } from "../../types/FileNode";

import "./Explorer.css";

interface ExplorerNodeProps {
  node: FileNode;
  level: number;
  onFileClick: (node: FileNode) => void;
  selectedFile: FileNode | null;

  expandedFolders: Set<string>;
  onToggleFolder: (relativePath: string) => void;
}

function ExplorerNode({
  node,
  level,
  onFileClick,
  selectedFile,
  expandedFolders,
  onToggleFolder,
}: ExplorerNodeProps) {
  const isDirectory = node.type === "directory";

  // Expansion state is based on relativePath
  const expanded = expandedFolders.has(node.relativePath);

  // Selected file is identified by absolute path
  const isSelected = selectedFile?.path === node.path;

  // Reference to this explorer row
  const rowRef = useRef<HTMLDivElement>(null);

  // Automatically scroll selected file into view
  useEffect(() => {
    if (isSelected) {
      rowRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [isSelected]);

  function handleClick() {
    if (isDirectory) {
      onToggleFolder(node.relativePath);
    } else {
      onFileClick(node);
    }
  }

  return (
    <div>
      <div
        ref={rowRef}
        className={`explorer-row ${isSelected ? "selected" : ""}`}
        style={{ paddingLeft: `${level * 18}px` }}
        onClick={handleClick}
      >
        <span className="explorer-arrow">
          {isDirectory ? (expanded ? "▼" : "▶") : ""}
        </span>

        <span className="explorer-icon">
          {isDirectory ? (expanded ? "📂" : "📁") : "📄"}
        </span>

        <span className="explorer-name">
          {node.name}
        </span>
      </div>

      {expanded &&
        node.children?.map((child) => (
          <ExplorerNode
            key={child.path}
            node={child}
            level={level + 1}
            onFileClick={onFileClick}
            selectedFile={selectedFile}
            expandedFolders={expandedFolders}
            onToggleFolder={onToggleFolder}
          />
        ))}
    </div>
  );
}

export default ExplorerNode;