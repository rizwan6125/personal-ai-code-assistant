import ts from "typescript";

import { codeIntelligenceSessionFactory } from "./CodeIntelligenceSessionFactory";
import { workspaceEditApplier } from "./WorkspaceEditApplier";
import type { WorkspaceEdit } from "./WorkspaceEdit";
import { workspaceEditMapper } from "./WorkspaceEditMapper";

export interface RenameResult {
  /**
   * Whether the symbol
   * can be renamed.
   */
  canRename: boolean;

  /**
   * User-friendly reason
   * when rename is not allowed.
   */
  reason?: string;

  /**
   * Workspace edits that
   * should be applied.
   */
  workspaceEdit?: WorkspaceEdit;
}

/**
 * Performs semantic rename using
 * the TypeScript Language Service.
 */
export class RenameSymbolService {
  async renameSymbol(
    projectPath: string,
    fileName: string,
    position: number,
    newName: string,
    apply = false
  ): Promise<RenameResult> {
    const session =
      codeIntelligenceSessionFactory.create(
        projectPath
      );

    if (!session) {
      return {
        canRename: false,
        reason: "Project is not indexed.",
      };
    }

    const renameInfo =
      session.languageService.getRenameInfo(
        fileName,
        position
      );

    if (!renameInfo.canRename) {
      return {
        canRename: false,
        reason:
          renameInfo.localizedErrorMessage,
      };
    }

    const locations =
      session.languageService.findRenameLocations(
        fileName,
        position,
        false,
        false,
        true
      );

    if (!locations) {
      return {
        canRename: false,
        reason:
          "No rename locations found.",
      };
    }

    const fileChanges =
      this.groupLocations(
        locations,
        newName
      );

    const workspaceEdit =
      workspaceEditMapper.map(
        fileChanges
      );

    if (apply) {
      await workspaceEditApplier.apply(
        workspaceEdit
      );
    }

    return {
      canRename: true,
      workspaceEdit,
    };
  }

  /**
   * Converts rename locations into
   * FileTextChanges.
   */
  private groupLocations(
    locations: readonly ts.RenameLocation[],
    newName: string
  ): ts.FileTextChanges[] {
    const files = new Map<
      string,
      ts.TextChange[]
    >();

    for (const location of locations) {
      const edits =
        files.get(location.fileName) ??
        [];

      edits.push({
        span: location.textSpan,
        newText: newName,
      });

      files.set(
        location.fileName,
        edits
      );
    }

    return [...files.entries()].map(
      ([fileName, textChanges]) => ({
        fileName,
        textChanges,
      })
    );
  }
}

export const renameSymbolService =
  new RenameSymbolService();