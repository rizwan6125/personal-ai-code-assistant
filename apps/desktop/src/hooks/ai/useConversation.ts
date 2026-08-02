import { useCallback, useState } from "react";

import type {
  AIConversationMessage,
  AIMessageRole,
} from "../../types/AIConversationMessage";

export interface UseConversation {
  messages: AIConversationMessage[];

  addMessage(
    role: AIMessageRole,
    content: string
  ): AIConversationMessage;

  updateMessage(
    id: string,
    content: string
  ): void;

  setLoading(
    id: string,
    loading: boolean
  ): void;

  setError(
    id: string,
    error: boolean
  ): void;

  removeMessage(id: string): void;

  clear(): void;
}

export function useConversation(): UseConversation {
  const [messages, setMessages] =
    useState<AIConversationMessage[]>([]);

  const addMessage = useCallback(
    (
      role: AIMessageRole,
      content: string
    ): AIConversationMessage => {
      const message: AIConversationMessage = {
        id: crypto.randomUUID(),
        role,
        content,
        createdAt: new Date(),
        loading: false,
        error: false,
      };

      setMessages((previous) => [
        ...previous,
        message,
      ]);

      return message;
    },
    []
  );

  const updateMessage = useCallback(
    (
      id: string,
      content: string
    ) => {
      setMessages((previous) =>
        previous.map((message) =>
          message.id === id
            ? {
                ...message,
                content,
              }
            : message
        )
      );
    },
    []
  );

  const setLoading = useCallback(
    (
      id: string,
      loading: boolean
    ) => {
      setMessages((previous) =>
        previous.map((message) =>
          message.id === id
            ? {
                ...message,
                loading,
              }
            : message
        )
      );
    },
    []
  );

  const setError = useCallback(
    (
      id: string,
      error: boolean
    ) => {
      setMessages((previous) =>
        previous.map((message) =>
          message.id === id
            ? {
                ...message,
                error,
              }
            : message
        )
      );
    },
    []
  );

  const removeMessage = useCallback(
    (id: string) => {
      setMessages((previous) =>
        previous.filter(
          (message) =>
            message.id !== id
        )
      );
    },
    []
  );

  const clear = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    addMessage,
    updateMessage,
    setLoading,
    setError,
    removeMessage,
    clear,
  };
}