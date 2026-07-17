import { FileType } from "./FileType";

export interface FileNode {
  /**
   * File or folder name
   * Example: App.tsx
   */
  name: string;

  /**
   * Absolute path
   * Example:
   * D:\Projects\Todo-App\src\App.tsx
   */
  path: string;

  /**
   * Relative path from the project root
   * Example:
   * src/App.tsx
   */
  relativePath: string;

  /**
   * File or Directory
   */
  type: FileType;

  /**
   * Child nodes (only for directories)
   */
  children?: FileNode[];
}