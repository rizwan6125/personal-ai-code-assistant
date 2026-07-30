import type { Command } from "../types/command";

function scoreText(
  query: string,
  text: string
): number {
  if (!query) {
    return 0;
  }

  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();

  // Exact match
  if (t === q) {
    return 1000;
  }

  // Starts with
  if (t.startsWith(q)) {
    return 800;
  }

  // Contains
  if (t.includes(q)) {
    return 600;
  }

  // Sequential fuzzy matching
  let score = 0;
  let index = 0;

  for (const char of q) {
    const found = t.indexOf(char, index);

    if (found === -1) {
      return -1;
    }

    score += 10;

    if (found === index) {
      score += 5;
    }

    index = found + 1;
  }

  return score;
}

export function fuzzySearchCommands(
  commands: Command[],
  query: string
): Command[] {
  const trimmed = query.trim();

  if (!trimmed) {
    return commands;
  }

  return commands
    .map((command) => {
      const values = [
        command.title,
        command.description ?? "",
        command.category ?? "",
        ...(command.keywords ?? []),
      ];

      const bestScore = Math.max(
        ...values.map((value) =>
          scoreText(trimmed, value)
        )
      );

      return {
        command,
        score: bestScore,
      };
    })
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.command);
}