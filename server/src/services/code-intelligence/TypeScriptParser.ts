import { readFile } from "fs/promises";
import ts from "typescript";

/**
 * Parses a source file into a TypeScript AST.
 */
export async function parseSourceFile(
  filePath: string
): Promise<ts.SourceFile> {
  const source = await readFile(
    filePath,
    "utf8"
  );

  return ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true
  );
}