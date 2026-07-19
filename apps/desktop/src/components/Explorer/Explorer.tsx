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
   * Stores the relative paths of all expanded folders.
   */
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set([tree.relativePath])
  );

  /**
   * Toggle a folder's expanded/collapsed state.
   */
  function toggleFolder(folderPath: string) {
    setExpandedFolders((previous) => {
      const next = new Set(previous);

      if (next.has(folderPath)) {
        next.delete(folderPath);
      } else {
        next.add(folderPath);
      }

      return next;
    });
  }

  /**
   * Automatically expand all parent folders
   * whenever a file is selected.
   */
  useEffect(() => {
    if (!selectedFile) {
      return;
    }

    const folders = selectedFile.relativePath.split(/[\\/]/);

    setExpandedFolders((previous) => {
      const next = new Set(previous);

      // Keep the project root expanded.
      next.add(tree.relativePath);

      let currentPath = "";

      // Ignore the last segment (the file name).
      for (let i = 0; i < folders.length - 1; i++) {
        currentPath = currentPath
          ? `${currentPath}/${folders[i]}`
          : folders[i];

        next.add(currentPath);
      }

      return next;
    });
  }, [selectedFile, tree.relativePath]);

  return (
    <div className="explorer">
      <ExplorerNode
        node={tree}
        level={0}
        onFileClick={onFileClick}
        selectedFile={selectedFile}
        expandedFolders={expandedFolders}
        onToggleFolder={toggleFolder}
      />
    </div>
  );
}

export default Explorer;