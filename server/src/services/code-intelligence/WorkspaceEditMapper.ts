import ts from "typescript";

import type {
  FileEdit,
  TextEdit,
  WorkspaceEdit,
} from "./WorkspaceEdit";

/**
 * Maps TypeScript workspace edits
 * into the application's domain model.
 */
export class WorkspaceEditMapper {
  /**
   * Converts TypeScript file edits
   * into a WorkspaceEdit.
   */
  map(
    changes: readonly ts.FileTextChanges[]
  ): WorkspaceEdit {
    return {
      files: changes.map(
        (change): FileEdit => ({
          fileName: change.fileName,
          edits: change.textChanges.map(
            (
              textChange
            ): TextEdit => ({
              start:
                textChange.span.start,
              length:
                textChange.span.length,
              newText:
                textChange.newText,
            })
          ),
        })
      ),
    };
  }
}

export const workspaceEditMapper =
  new WorkspaceEditMapper();