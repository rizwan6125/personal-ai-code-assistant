import { useEffect, useRef } from "react";

import "./AIConversation.css";

import AIMessage from "./AIMessage";

import type {
  AIConversationMessage,
} from "../../types/AIConversationMessage";

interface AIConversationProps {
  messages: AIConversationMessage[];

  loading?: boolean;

  emptyTitle?: string;

  emptyDescription?: string;
}

export default function AIConversation({
  messages,
  loading = false,
  emptyTitle = "🤖 AI Assistant",
  emptyDescription =
    "Start a conversation to ask questions, explain code, review files or generate documentation.",
}: AIConversationProps) {
  const endRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="ai-conversation-empty">
        <h3>{emptyTitle}</h3>

        <p>{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="ai-conversation">
      {messages.map((message) => (
        <AIMessage
          key={message.id}
          message={message}
        />
      ))}

      {loading && (
        <div className="ai-conversation-loading">
          🤖 Thinking...
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}