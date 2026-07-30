import type { EditRequest } from "./EditRequest";

/**
 * Builds prompts for AI-powered
 * code editing.
 */
export class EditPromptBuilder {
  /**
   * Builds the prompt sent to the LLM.
   */
  build(
    request: EditRequest
  ): string {
    return `
You are an expert software engineer.

Your task is to modify the supplied source code.

Return ONLY a valid JSON array.

Each object must contain:

- file
- type
- start
- end
- text
- reason

Do not include markdown.
Do not include explanations.
Do not include code fences.

Instruction:

${request.instruction}

File:

${request.file}

Source Code:

${request.content}
`.trim();
  }
}

/**
 * Shared singleton.
 */
export const editPromptBuilder =
  new EditPromptBuilder();