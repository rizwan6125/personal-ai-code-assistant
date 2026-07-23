import path from "path";

import type { AIContext } from "@personal-ai/shared";

export class RepositorySummary {
  build(context: AIContext): string {
    const folders = new Set<string>();
    const languages = new Set<string>();

    for (const file of context.files) {
      languages.add(file.language);

      const relative = path.relative(
        context.projectPath,
        file.path
      );

      const dir = path.dirname(relative);

      if (dir !== ".") {
        folders.add(dir.split(path.sep)[0]);
      }
    }

    const topFolders = [...folders]
      .sort()
      .slice(0, 20);

    const topFiles = context.files
      .slice(0, 10)
      .map(file =>
        path.relative(
          context.projectPath,
          file.path
        )
      );

    return `
Repository Summary

Project
-------
${context.projectName}

Statistics
----------
Files: ${context.totalFiles}
Languages: ${[...languages].join(", ")}

Top Level Folders
-----------------
${topFolders.join("\n")}

Example Files
-------------
${topFiles.join("\n")}
`;
  }
}