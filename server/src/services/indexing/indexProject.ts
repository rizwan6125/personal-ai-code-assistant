import { stat } from "fs/promises";
import path from "path";

import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

import { ReferenceIndexer } from "../code-intelligence/ReferenceIndexer";
import { SymbolIndexer } from "../code-intelligence/SymbolIndexer";
import { parseSourceFile } from "../code-intelligence/TypeScriptParser";

import { FileIndex } from "./FileIndex";

const INDEXABLE_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
]);

/**
 * Builds a fresh file index for a project.
 *
 * This function is intentionally pure.
 * It does NOT interact with ProjectIndexStore.
 */
export async function buildFileIndex(
  root: FileNode
): Promise<FileIndex> {
  const index = new FileIndex();

  const symbolIndexer =
    new SymbolIndexer();

  const referenceIndexer =
    new ReferenceIndexer();

  await traverse(
    root,
    index,
    symbolIndexer,
    referenceIndexer
  );

  return index;
}

/**
 * Recursively indexes every file.
 */
async function traverse(
  node: FileNode,
  index: FileIndex,
  symbolIndexer: SymbolIndexer,
  referenceIndexer: ReferenceIndexer
): Promise<void> {
  if (node.type === FileType.FILE) {
    await indexFile(
      node,
      index,
      symbolIndexer,
      referenceIndexer
    );

    return;
  }

  await Promise.all(
    (node.children ?? []).map((child) =>
      traverse(
        child,
        index,
        symbolIndexer,
        referenceIndexer
      )
    )
  );
}

/**
 * Indexes a single file.
 */
async function indexFile(
  node: FileNode,
  index: FileIndex,
  symbolIndexer: SymbolIndexer,
  referenceIndexer: ReferenceIndexer
): Promise<void> {
  const stats = await stat(node.path);

  index.add({
    path: node.path,
    relativePath: node.relativePath,
    name: node.name,
    extension: path
      .extname(node.name)
      .replace(".", ""),
    size: stats.size,
    lastModified: stats.mtimeMs,
  });

  const extension = path
    .extname(node.name)
    .toLowerCase();

  if (
    !INDEXABLE_EXTENSIONS.has(
      extension
    )
  ) {
    return;
  }

  try {
    const sourceFile =
      await parseSourceFile(
        node.path
      );

    const symbols =
      symbolIndexer.indexSourceFile(
        sourceFile,
        node.path,
        node.relativePath
      );

    for (const symbol of symbols) {
      index.addSymbol(symbol);
    }

    const references =
      referenceIndexer.indexSourceFile(
        sourceFile,
        node.path,
        node.relativePath
      );

    for (const reference of references) {
      index.addReference(reference);
    }
  } catch (error) {
    console.warn(
      `Failed to index ${node.relativePath}`,
      error
    );
  }
}