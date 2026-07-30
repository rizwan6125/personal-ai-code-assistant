import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaMarkdown,
  FaGitAlt,
  FaDocker,
  FaNpm,
} from "react-icons/fa";

import {
  SiTypescript,
  SiJavascript,
  SiJson,
  SiSass,
  SiYaml,
  SiVite,
} from "react-icons/si";

import {
  Folder,
  File,
} from "lucide-react";

import { FileType } from "@personal-ai/shared";
import type { FileNode } from "@personal-ai/shared";

interface Props {
  file: Pick<FileNode, "name" | "type">;
  size?: number;
}

export default function FileIcon({
  file,
  size = 16,
}: Props) {
  if (file.type === FileType.DIRECTORY) {
    return <Folder size={size} />;
  }

  const name = file.name.toLowerCase();

  switch (name) {
    case "package.json":
      return <FaNpm size={size} color="#CB3837" />;

    case "dockerfile":
      return <FaDocker size={size} color="#2496ED" />;

    case ".gitignore":
      return <FaGitAlt size={size} color="#F05032" />;

    case "vite.config.ts":
      return <SiVite size={size} color="#646CFF" />;
  }

  const ext =
    name.split(".").pop() ?? "";

  switch (ext) {
    case "tsx":
      return <FaReact size={size} color="#61DAFB" />;

    case "jsx":
      return <FaReact size={size} color="#61DAFB" />;

    case "ts":
      return (
        <SiTypescript
          size={size}
          color="#3178C6"
        />
      );

    case "js":
      return (
        <SiJavascript
          size={size}
          color="#F7DF1E"
        />
      );

    case "json":
      return (
        <SiJson
          size={size}
          color="#F7DF1E"
        />
      );

    case "css":
      return (
        <FaCss3Alt
          size={size}
          color="#1572B6"
        />
      );

    case "scss":
    case "sass":
      return (
        <SiSass
          size={size}
          color="#CC6699"
        />
      );

    case "html":
      return (
        <FaHtml5
          size={size}
          color="#E34F26"
        />
      );

    case "md":
      return (
        <FaMarkdown
          size={size}
          color="#ffffff"
        />
      );

    case "py":
      return (
        <FaPython
          size={size}
          color="#3776AB"
        />
      );

    case "java":
      return (
        <FaJava
          size={size}
          color="#ED8B00"
        />
      );

    case "yml":
    case "yaml":
      return (
        <SiYaml
          size={size}
          color="#CB171E"
        />
      );

    case "node":
      return (
        <FaNodeJs
          size={size}
          color="#339933"
        />
      );

    default:
      return <File size={size} />;
  }
}