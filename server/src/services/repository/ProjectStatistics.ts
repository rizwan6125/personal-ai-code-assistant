import path from "path";

import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

/**
 * Repository statistics.
 */
export interface ProjectStatistics {
  totalFiles: number;

  extensions: Map<string, number>;

  languages: string[];
}

/**
 * Calculates project statistics.
 */
export class ProjectStatisticsBuilder {
  build(
    root: FileNode
  ): ProjectStatistics {
    let totalFiles = 0;

    const extensions =
      new Map<string, number>();

    this.walk(
      root,
      () => {
        totalFiles++;
      },
      (extension) => {
        extensions.set(
          extension,
          (extensions.get(extension) ?? 0) +
            1
        );
      }
    );

    return {
      totalFiles,
      extensions,
      languages:
        this.detectLanguages(
          extensions
        ),
    };
  }

  /**
   * Traverse every file.
   */
  private walk(
    node: FileNode,
    onFile: () => void,
    onExtension: (
      extension: string
    ) => void
  ): void {
    if (node.type === FileType.FILE) {
      onFile();

      const extension = path
        .extname(node.name)
        .replace(".", "")
        .toLowerCase();

      if (extension) {
        onExtension(extension);
      }

      return;
    }

    for (const child of node.children ?? []) {
      this.walk(
        child,
        onFile,
        onExtension
      );
    }
  }

  /**
   * Convert file extensions
   * into programming languages.
   */
  private detectLanguages(
    extensions: Map<string, number>
  ): string[] {
    const languages =
      new Set<string>();

    for (const extension of extensions.keys()) {
      switch (extension) {
        case "ts":
        case "tsx":
          languages.add(
            "TypeScript"
          );
          break;

        case "js":
        case "jsx":
          languages.add(
            "JavaScript"
          );
          break;

        case "json":
          languages.add("JSON");
          break;

        case "md":
          languages.add(
            "Markdown"
          );
          break;

        case "css":
          languages.add("CSS");
          break;

        case "html":
          languages.add(
            "HTML"
          );
          break;
      }
    }

    return [...languages].sort();
  }
}