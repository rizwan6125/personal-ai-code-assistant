import type { FileType } from "./FileType";

export interface FileNode {
  name: string;
  path: string;
  relativePath: string;
  type: FileType;
  children?: FileNode[];
}