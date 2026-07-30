/**
 * Request for an AI-powered code edit.
 */
export interface EditRequest {
  /**
   * Workspace root.
   */
  projectPath: string;

  /**
   * File to edit.
   */
  file: string;

  /**
   * Current file contents.
   */
  content: string;

  /**
   * User instruction.
   *
   * Example:
   * "Rename UserService to AccountService."
   */
  instruction: string;
}