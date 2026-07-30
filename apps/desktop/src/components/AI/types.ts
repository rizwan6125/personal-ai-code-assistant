/**
 * Public API exposed by the AI chat.
 */
export interface AIChatHandle {
  /**
   * Sends an arbitrary prompt.
   */
  sendPrompt(
    prompt: string
  ): void;

  /**
   * Reviews the currently opened file.
   */
  reviewCurrentFile(): void;

  /**
   * Refactors the currently opened file.
   */
  refactorCurrentFile(): void;
}