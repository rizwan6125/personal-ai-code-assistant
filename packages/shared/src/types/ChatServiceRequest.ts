import type { ChatMessage } from "./ChatMessage";

export interface CurrentFileContext {
  /**
   * Absolute file path.
   */
  path: string;

  /**
   * File name.
   */
  name: string;

  /**
   * Current file content.
   */
  content: string;
}

export interface ChatServiceRequest {
  /**
   * Conversation history.
   */
  messages: ChatMessage[];

  /**
   * Optional project root path.
   */
  projectPath?: string;

  /**
   * Currently opened file in the editor.
   */
  currentFile?: CurrentFileContext;

  /**
   * Enable streaming responses.
   */
  stream?: boolean;
}