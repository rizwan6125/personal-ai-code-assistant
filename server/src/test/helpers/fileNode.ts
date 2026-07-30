import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

export function file(
  name: string,
  relativePath = name,
  path = `/project/${relativePath}`
): FileNode {
  return {
    name,
    path,
    relativePath,
    type: FileType.FILE,
  };
}

export function directory(
  name: string,
  children: FileNode[] = [],
  relativePath = name,
  path = `/project/${relativePath}`
): FileNode {
  return {
    name,
    path,
    relativePath,
    type: FileType.DIRECTORY,
    children,
  };
}

export function project(
  name = "Project",
  children: FileNode[] = []
): FileNode {
  return {
    name,
    path: "/project",
    relativePath: "",
    type: FileType.DIRECTORY,
    children,
  };
}