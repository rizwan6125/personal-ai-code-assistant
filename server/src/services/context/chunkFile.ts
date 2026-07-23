import type { CodeChunk } from "@personal-ai/shared";

import { AI_CONTEXT_CONFIG } from "../../config/aiContext";

/**
 * Rough token estimation.
 *
 * Most LLM tokenizers average about 4 characters per token.
 * This approximation is sufficient for budgeting context windows.
 */
function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

/**
 * Split source code into AI-friendly chunks.
 */
export function chunkFile(
  content: string,
  chunkSize: number = AI_CONTEXT_CONFIG.DEFAULT_CHUNK_SIZE
): CodeChunk[] {
  // Skip completely empty files
  if (!content.trim()) {
    return [];
  }

  const lines = content.split(/\r?\n/);

  const chunks: CodeChunk[] = [];

  let chunkIndex = 0;

  for (let i = 0; i < lines.length; i += chunkSize) {
    const chunkLines = lines.slice(i, i + chunkSize);
    const chunkContent = chunkLines.join("\n");

    // Skip empty chunks
    if (!chunkContent.trim()) {
      continue;
    }

    chunks.push({
      id: `chunk-${chunkIndex}`,
      index: chunkIndex,
      startLine: i + 1,
      endLine: Math.min(i + chunkSize, lines.length),
      tokenCount: estimateTokens(chunkContent),
      content: chunkContent,
    });

    chunkIndex++;
  }

  return chunks;
}