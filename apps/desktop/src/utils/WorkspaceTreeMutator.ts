import type { FileNode } from "@personal-ai/shared";

export class WorkspaceTreeMutator {
  /**
   * Insert a new file/folder into the existing tree.
   */
  static insertNode(
    root: FileNode,
    node: FileNode
  ): FileNode {
    const clone = structuredClone(root);

    const parentRelative =
      this.getParentRelativePath(
        node.relativePath
      );

    console.log("================================");
    console.log(
      "[TreeMutator] Searching parent:",
      parentRelative
    );
    console.log("================================");

    const parent =
      this.findNode(
        clone,
        parentRelative
      );

    console.log("================================");
    console.log(
      "[TreeMutator] Parent found:",
      parent
    );
    console.log("================================");

    if (!parent) {
      console.warn(
        "[TreeMutator] Parent not found:",
        parentRelative
      );

      return clone;
    }

    if (!parent.children) {
      parent.children = [];
    }

    const exists =
      parent.children.some(
        child =>
          child.relativePath ===
          node.relativePath
      );

    if (exists) {
      console.log(
        "[TreeMutator] Node already exists."
      );

      return clone;
    }

    parent.children.push(node);

    parent.children.sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === "directory"
          ? -1
          : 1;
      }

      return a.name.localeCompare(
        b.name
      );
    });

    console.log("================================");
    console.log(
      "[TreeMutator] Children:"
    );
    console.table(
      parent.children.map(child => ({
        name: child.name,
        relativePath:
          child.relativePath,
      }))
    );
    console.log("================================");

    return clone;
  }

  /**
   * Find node by relative path.
   */
  static findNode(
    root: FileNode,
    relativePath: string
  ): FileNode | null {
    const current =
      root.relativePath.replace(
        /\\/g,
        "/"
      );

    const target =
      relativePath.replace(
        /\\/g,
        "/"
      );

    console.log(
      "CURRENT:",
      current
    );

    console.log(
      "TARGET:",
      target
    );

    if (current === target) {
      console.log(
        "✅ MATCH:",
        current
      );

      return root;
    }

    for (const child of root.children ?? []) {
      console.log(
        "Searching child:",
        child.relativePath
      );

      const result =
        this.findNode(
          child,
          relativePath
        );

      if (result) {
        return result;
      }
    }

    console.log(
      "Leaving:",
      current
    );

    return null;
  }

  /**
   * Get parent relative path.
   *
   * src/components/App.tsx
   * ->
   * src/components
   */
  private static getParentRelativePath(
    relativePath: string
  ) {
    const normalized =
      relativePath.replace(
        /\\/g,
        "/"
      );

    const index =
      normalized.lastIndexOf("/");

    if (index === -1) {
      return ".";
    }

    return normalized.substring(
      0,
      index
    );
  }
}