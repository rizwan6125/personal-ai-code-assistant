import type { ChatSession } from "@personal-ai/shared";

const STORAGE_KEY = "personal-ai-chat-sessions";

/**
 * Load all chat sessions.
 */
export function loadChatSessions(): ChatSession[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      return [];
    }

    return JSON.parse(data) as ChatSession[];
  } catch (error) {
    console.error("Failed to load chat sessions:", error);
    return [];
  }
}

/**
 * Save all chat sessions.
 */
export function saveChatSessions(
  sessions: ChatSession[]
): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(sessions)
    );
  } catch (error) {
    console.error("Failed to save chat sessions:", error);
  }
}

/**
 * Create a new chat session.
 */
export function createChatSession(): ChatSession {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: "New Chat",
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

/**
 * Update an existing session.
 */
export function updateChatSession(
  sessions: ChatSession[],
  session: ChatSession
): ChatSession[] {
  return sessions.map((item) =>
    item.id === session.id ? session : item
  );
}

/**
 * Delete a session.
 */
export function deleteChatSession(
  sessions: ChatSession[],
  sessionId: string
): ChatSession[] {
  return sessions.filter(
    (session) => session.id !== sessionId
  );
}