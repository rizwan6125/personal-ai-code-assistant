import path from "path";

import { SymbolIndexer } from "./SymbolIndexer";

async function main() {
  const indexer = new SymbolIndexer();

  // Change this to any TypeScript file in your project.
  const filePath = path.resolve(
    "src/services/context/index.ts"
  );

  const relativePath =
    "src/services/context/index.ts";

  const symbols =
    await indexer.indexFile(
      filePath,
      relativePath
    );

  console.log("\n===== SYMBOLS =====");

  for (const symbol of symbols) {
    console.log(
      `${symbol.kind.padEnd(12)} ${symbol.name} (${symbol.line}:${symbol.column})`
    );
  }

  console.log("===================\n");
}

main().catch(console.error);