import { promises as fs } from "fs";

export async function readFile(filePath: string): Promise<string> {
  const content = await fs.readFile(filePath, "utf-8");

  return content;
}