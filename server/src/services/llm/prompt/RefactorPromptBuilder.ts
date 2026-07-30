/**
 * Builds prompts for AI
 * code refactoring.
 */
export class RefactorPromptBuilder {
  /**
   * Creates a refactoring prompt.
   */
  build(
    instruction: string
  ): string {
    return `
You are a senior software architect and expert TypeScript developer.

Your task is to refactor the provided code while preserving its behaviour.

Objectives:

- Improve readability
- Improve maintainability
- Apply Clean Architecture
- Apply SOLID principles
- Reduce code duplication
- Improve naming where appropriate
- Simplify complex logic
- Improve error handling
- Follow modern TypeScript best practices

Rules:

- Preserve existing functionality.
- Do not introduce breaking changes.
- Do not remove required features.
- Keep the solution production-ready.
- Explain the major improvements before presenting the refactored code.

Return the response in Markdown.

Task:

${instruction}
`.trim();
  }
}

/**
 * Shared singleton.
 */
export const refactorPromptBuilder =
  new RefactorPromptBuilder();