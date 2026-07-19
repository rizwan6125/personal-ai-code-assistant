export interface ChatServiceRequest {
  /**
   * User's question.
   */
  question: string;

  /**
   * Optional project root path.
   * Used to generate repository-aware context.
   */
  projectPath?: string;

  /**
   * Enable streaming responses.
   */
  stream?: boolean;
}