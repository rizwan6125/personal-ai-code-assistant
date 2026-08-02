import ts from "typescript";

import { projectStore } from "../indexing";

export interface HoverInfo {
  contents: string;
}

export class HoverService {
  getHover(
    projectPath: string,
    filePath: string,
    position: number
  ): HoverInfo | null {
    const project =
      projectStore.getProject(projectPath);

    if (!project) {
      return null;
    }

    const languageService =
      project.languageService;

    const quickInfo =
      languageService.getQuickInfoAtPosition(
        filePath,
        position
      );

    if (!quickInfo) {
      return null;
    }

    const display =
      ts.displayPartsToString(
        quickInfo.displayParts ?? []
      );

    const documentation =
      ts.displayPartsToString(
        quickInfo.documentation ?? []
      );

    const contents =
      documentation
        ? `${display}\n\n${documentation}`
        : display;

    return {
      contents,
    };
  }
}

export const hoverService =
  new HoverService();