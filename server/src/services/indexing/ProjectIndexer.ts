import { importGraphBuilder } from "../analysis/ImportGraphBuilder";
import { symbolGraphBuilder } from "../analysis/SymbolGraphBuilder";
import { languageServiceBuilder } from "../code-intelligence/LanguageServiceBuilder";
import { programBuilder } from "../code-intelligence/ProgramBuilder";
import { embeddingService } from "../embeddings";
import { RepositorySummaryBuilder } from "../repository";
import { scanDirectory } from "../scanner";

import {
  buildFileIndex,
  projectStore,
} from "./";

import { fileWatcherManager } from "../file-watcher/FileWatcherManager";

export class ProjectIndexer {
  async indexProject(
    projectPath: string
  ) {
    projectStore.beginIndexing(
      projectPath
    );

    try {
      console.log(
        "1. Scanning project..."
      );

      const projectTree =
        await scanDirectory(
          projectPath
        );

      console.log(
        "2. Building file index..."
      );

      const fileIndex =
        await buildFileIndex(
          projectTree
        );

      console.log(
        "3. Building repository summary..."
      );

      const repositorySummary =
        new RepositorySummaryBuilder().build(
          projectTree
        );

      console.log(
        "4. Collecting TS files..."
      );

      const rootFiles = fileIndex
        .getAll()
        .map((file) => file.path)
        .filter(
          (filePath) =>
            filePath.endsWith(".ts") ||
            filePath.endsWith(".tsx")
        );

      console.log(
        `Found ${rootFiles.length} TypeScript files`
      );

      console.log(
        "5. Building TypeScript Program..."
      );

      const program =
        programBuilder.build(
          rootFiles
        );

      console.log(
        "6. Building Import Graph..."
      );

      importGraphBuilder.build(
        program
      );

      console.log(
        "7. Building Language Service..."
      );

      const languageService =
        languageServiceBuilder.build(
          rootFiles
        );

      console.log(
        "8. Building Symbol Graph..."
      );

      const symbolGraph =
        symbolGraphBuilder.build(
          program
        );

      console.log(
        `Found ${symbolGraph.symbols.length} symbols`
      );

      console.log(
        "9. Updating project store..."
      );

      projectStore.replace(
        projectPath,
        {
          fileIndex,
          projectTree,
          repositorySummary,
          program,
          languageService,
          symbolGraph,
          indexedAt: Date.now(),
          version: 1,
        }
      );

      console.log(
        "=== AFTER REPLACE ==="
      );
      console.log(
        projectStore.getProjects()
      );
      console.log(
        projectStore.getProject(
          projectPath
        )
      );

      console.log(
        "10. Building embeddings..."
      );

      await embeddingService.indexProject(
        projectPath
      );

      console.log(
        "11. Starting File Watcher..."
      );

      await fileWatcherManager.watch(
        projectPath
      );

      console.log(
        "12. Project indexing complete."
      );

      return {
        tree: projectTree,
        index: fileIndex,
        repositorySummary,
      };
    } finally {
      projectStore.finishIndexing(
        projectPath
      );
    }
  }
}

export const projectIndexer =
  new ProjectIndexer();