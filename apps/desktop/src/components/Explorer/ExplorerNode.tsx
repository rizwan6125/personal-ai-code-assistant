import { useEffect, useRef } from "react";

import type { FileNode } from "@personal-ai/shared";

import FileIcon from "../Common/FileIcon";

import "./Explorer.css";

interface ExplorerNodeProps {
  node: FileNode;
  level: number;
  onFileClick: (node: FileNode) => void;
  selectedFile: FileNode | null;

  expandedFolders: Set<string>;
  onToggleFolder: (relativePath: string) => void;
}

export default function ExplorerNode({
  node,
  level,
  onFileClick,
  selectedFile,
  expandedFolders,
  onToggleFolder,
}: ExplorerNodeProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const isDirectory = node.type === "directory";

  const expanded = expandedFolders.has(node.relativePath);

  const isSelected = selectedFile?.path === node.path;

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
      return;
    }

    onFileClick(node);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLDivElement>
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  }

  return (
    <>
      <div
        ref={rowRef}
        className={`explorer-row ${isSelected ? "selected" : ""}`}
        style={{ paddingLeft: `${level * 18}px` }}
        role="treeitem"
        tabIndex={0}
        aria-expanded={isDirectory ? expanded : undefined}
        aria-selected={isSelected}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <span className="explorer-arrow">
          {isDirectory ? (expanded ? "▼" : "▶") : ""}
        </span>

        <div className="explorer-node-label">
          <FileIcon file={node} size={16} />

          <span className="explorer-name">
            {node.name}
          </span>
        </div>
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
    </>
  );
}