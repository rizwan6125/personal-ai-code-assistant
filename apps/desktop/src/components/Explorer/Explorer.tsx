import { useEffect, useState } from "react";

import type { FileNode } from "../../types/FileNode";
import ExplorerNode from "./ExplorerNode";

interface ExplorerProps {
  tree: FileNode;
  onFileClick: (node: FileNode) => void;
  selectedFile: FileNode | null;
}

function Explorer({
  tree,
  onFileClick,
  selectedFile,
}: ExplorerProps) {
  /**
   * Stores expanded folder relative paths.
   */
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set([tree.relativePath])
  );

  function toggleFolder(relativePath: string) {
    setExpandedFolders((previous) => {
      const next = new Set(previous);

      if (next.has(relativePath)) {
        next.delete(relativePath);
      } else {
        next.add(relativePath);
      }

      return next;
    });
  }

  /**
   * Automatically expand all parent folders
   * of the currently selected file.
   */
  useEffect(() => {
    if (!selectedFile) return;

    const folders = selectedFile.relativePath.split("/");

    setExpandedFolders((previous) => {
      const next = new Set(previous);

      // Keep the project root expanded
      next.add(tree.relativePath);

      let current = "";

      // Ignore the last segment (the file name)
      for (let i = 0; i < folders.length - 1; i++) {
        current = current
          ? `${current}/${folders[i]}`
          : folders[i];

        next.add(current);
      }

      return next;
    });
  }, [selectedFile, tree.relativePath]);

  return (
    <div className="explorer">
      <ExplorerNode
        node={tree}
        level={0}
        selectedFile={selectedFile}
        onFileClick={onFileClick}
        expandedFolders={expandedFolders}
        onToggleFolder={toggleFolder}
      />
    </div>
  );
}

export default Explorer;