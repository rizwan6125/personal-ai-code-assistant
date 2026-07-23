import type { ChatMessage } from "./ChatMessage";

export interface ChatSession {
  /**
   * Unique session identifier.
   */
  id: string;

  /**
   * Display title shown in the sidebar.
   */
  title: string;

  /**
   * Chat creation time.
   */
  createdAt: string;

  /**
   * Last updated time.
   */
  updatedAt: string;

  /**
   * Complete conversation.
   */
  messages: ChatMessage[];
}