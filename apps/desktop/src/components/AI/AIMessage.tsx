import { useState } from "react";

import MarkdownMessage from "./MarkdownMessage";

import "./AIMessage.css";

import type {
  AIConversationMessage,
} from "../../types/AIConversationMessage";

interface AIMessageProps {
  message: AIConversationMessage;
}

export default function AIMessage({
  message,
}: AIMessageProps) {
  const [copied, setCopied] =
    useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        message.content
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Failed to copy message.",
        error
      );
    }
  }

  const roleLabel =
    message.role === "user"
      ? "🧑 You"
      : message.role === "assistant"
      ? "🤖 Assistant"
      : "⚙️ System";

  return (
    <div
      className={`ai-message ai-message-${message.role}`}
    >
      <div className="ai-message-header">
        <strong>{roleLabel}</strong>

        <div className="ai-message-actions">
          <span className="ai-message-time">
            {message.createdAt.toLocaleTimeString()}
          </span>

          {message.role ===
            "assistant" && (
            <button
              type="button"
              className="copy-button"
              onClick={() => {
                void handleCopy();
              }}
            >
              {copied
                ? "✅ Copied"
                : "📋 Copy"}
            </button>
          )}
        </div>
      </div>

      <div className="ai-message-content">
        {message.role ===
        "assistant" ? (
          <MarkdownMessage
            content={message.content}
          />
        ) : (
          message.content
        )}
      </div>

      {message.loading && (
        <div className="ai-message-status">
          ⏳ Generating...
        </div>
      )}

      {message.error && (
        <div className="ai-message-status error">
          ❌ Failed to generate response.
        </div>
      )}
    </div>
  );
}