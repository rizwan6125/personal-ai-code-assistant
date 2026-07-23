import type { ContextFile } from "@personal-ai/shared";

/**
 * Controls the amount of context that can be sent
 * to the LLM.
 */
export class PromptBudget {
  /**
   * Total characters currently used.
   */
  private usedCharacters = 0;

  constructor(
    private readonly maxCharacters = 100_000
  ) {}

  /**
   * Returns the maximum allowed characters.
   */
  get limit(): number {
    return this.maxCharacters;
  }

  /**
   * Returns the number of characters already used.
   */
  get used(): number {
    return this.usedCharacters;
  }

  /**
   * Returns the remaining available characters.
   */
  get remaining(): number {
    return Math.max(
      0,
      this.maxCharacters - this.usedCharacters
    );
  }

  /**
   * Calculates the size of a file.
   */
  private getFileSize(
    file: ContextFile
  ): number {
    return file.chunks.reduce(
      (total, chunk) =>
        total + chunk.content.length,
      0
    );
  }

  /**
   * Determines whether a file can fit
   * within the remaining prompt budget.
   */
  canAdd(
    file: ContextFile
  ): boolean {
    return (
      this.usedCharacters +
        this.getFileSize(file) <=
      this.maxCharacters
    );
  }

  /**
   * Adds a file to the prompt budget.
   */
  add(
    file: ContextFile
  ): boolean {
    if (!this.canAdd(file)) {
      return false;
    }

    this.usedCharacters +=
      this.getFileSize(file);

    return true;
  }

  /**
   * Clears the current budget usage.
   */
  reset(): void {
    this.usedCharacters = 0;
  }
}