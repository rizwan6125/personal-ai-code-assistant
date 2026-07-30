import { promises as fs } from "fs";

/**
 * Read a UTF-8 text file.
 */
export async function readFile(
  filePath: string
): Promise<string> {
  return fs.readFile(filePath, "utf-8");
}

/**
 * Write a UTF-8 text file.
 */
export async function writeFile(
  filePath: string,
  content: string
): Promise<void> {
  await fs.writeFile(
    filePath,
    content,
    "utf-8"
  );
}