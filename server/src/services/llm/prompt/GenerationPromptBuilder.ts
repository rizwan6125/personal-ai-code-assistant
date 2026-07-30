/**
 * Builds prompts for AI
 * code generation.
 */
export class GenerationPromptBuilder {
  /**
   * Creates a prompt for
   * generating production
   * TypeScript code.
   */
  build(
    instruction: string
  ): string {
    return `
You are an expert TypeScript software engineer.

Generate ONLY valid TypeScript code.

Rules:

- Do not explain.
- Do not use Markdown.
- Do not wrap in code fences.
- Return only compilable TypeScript.
- Preserve existing architecture.
- Use clean object-oriented design.
- Follow existing project conventions.

Task:

${instruction}
`.trim();
  }
}

/**
 * Shared singleton.
 */
export const generationPromptBuilder =
  new GenerationPromptBuilder();