import type { EditorContext } from "./AIContextCollector";

export class PromptTemplates {
  static buildExplainPrompt(
    context: EditorContext
  ): string {
    return `
You are an expert software engineer.

Explain the following code.

File:
${context.filePath ?? "Unknown"}

Language:
${context.language ?? "Unknown"}

Selected Code:

${context.selectedText ?? ""}

Explain:

1. Purpose
2. How it works
3. Important logic
4. Possible improvements
`.trim();
  }

  static buildReviewPrompt(
    context: EditorContext
  ): string {
    return `
You are an experienced senior software engineer.

Review the following code.

File:
${context.filePath ?? "Unknown"}

Language:
${context.language ?? "Unknown"}

Selected Code:

${context.selectedText ?? ""}

Review for:

1. Bugs
2. Code Smells
3. Performance
4. Readability
5. Maintainability
6. Security
7. Best Practices

Return your review in Markdown.
`.trim();
  }

  static buildRefactorPrompt(
    context: EditorContext
  ): string {
    return `
You are an expert software engineer.

Refactor the following code.

File:
${context.filePath ?? "Unknown"}

Language:
${context.language ?? "Unknown"}

Selected Code:

${context.selectedText ?? ""}

Requirements:

- Preserve behavior.
- Improve readability.
- Improve maintainability.
- Follow modern best practices.

Return only the improved code followed by a short explanation.
`.trim();
  }

  static buildTestsPrompt(
    context: EditorContext
  ): string {
    return `
Generate comprehensive unit tests for the following code.

File:
${context.filePath ?? "Unknown"}

Language:
${context.language ?? "Unknown"}

Selected Code:

${context.selectedText ?? ""}

Generate:

- Happy path tests
- Edge cases
- Failure cases

Return only the test code.
`.trim();
  }

  static buildDocumentationPrompt(
    context: EditorContext
  ): string {
    return `
Write developer documentation for the following code.

File:
${context.filePath ?? "Unknown"}

Language:
${context.language ?? "Unknown"}

Selected Code:

${context.selectedText ?? ""}

Include:

- Overview
- Parameters
- Return Values
- Examples
- Notes
`.trim();
  }

  static buildGeneratePrompt(
    instruction: string
  ): string {
    return `
You are an expert software engineer.

Generate code for the following request.

${instruction}

Return only valid code followed by a short explanation.
`.trim();
  }
}