import { promises as fs } from "fs";

import type {
  FileEdit,
  WorkspaceEdit,
} from "./WorkspaceEdit";

/**
 * Applies WorkspaceEdits
 * to project files.
 */
export class WorkspaceEditApplier {
  /**
   * Applies every file edit.
   */
  async apply(
    workspaceEdit: WorkspaceEdit
  ): Promise<void> {
    for (const file of workspaceEdit.files) {
      await this.applyFile(file);
    }
  }

  /**
   * Applies all edits for a file.
   *
   * Edits are processed from the end
   * of the file towards the beginning
   * so offsets remain valid.
   */
  private async applyFile(
    file: FileEdit
  ): Promise<void> {
    let content =
      await fs.readFile(
        file.fileName,
        "utf8"
      );

    const edits =
      [...file.edits].sort(
        (a, b) =>
          b.start - a.start
      );

    for (const edit of edits) {
      content =
        content.slice(
          0,
          edit.start
        ) +
        edit.newText +
        content.slice(
          edit.start +
            edit.length
        );
    }

    await fs.writeFile(
      file.fileName,
      content,
      "utf8"
    );
  }
}

export const workspaceEditApplier =
  new WorkspaceEditApplier();