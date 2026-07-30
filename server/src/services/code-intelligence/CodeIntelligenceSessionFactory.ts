import type { CodeIntelligenceSession } from "./CodeIntelligenceSession";

import { projectStore } from "../indexing";

/**
 * Creates semantic sessions for
 * indexed projects.
 */
export class CodeIntelligenceSessionFactory {
  /**
   * Creates a semantic session for
   * the requested project.
   */
  create(
    projectPath: string
  ): CodeIntelligenceSession | undefined {
    const project =
      projectStore.getProject(projectPath);

    if (!project) {
      return;
    }

    return {
      fileIndex: project.fileIndex,
      projectTree: project.projectTree,
      repositorySummary:
        project.repositorySummary,
      program: project.program,
      typeChecker:
        project.program.getTypeChecker(),
      languageService:
        project.languageService,
    };
  }
}

export const codeIntelligenceSessionFactory =
  new CodeIntelligenceSessionFactory();