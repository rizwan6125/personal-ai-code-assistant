import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  ChatMessage,
  CurrentFileContext,
} from "@personal-ai/shared";

import {
  streamChatWithAI,
} from "../../services/api";

import MarkdownMessage from "./MarkdownMessage";

import "./AIChat.css";

interface AIChatProps {
  projectPath: string;
  currentFile?: CurrentFileContext;
}

export default function AIChat({
  projectPath,
  currentFile,
}: AIChatProps) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<
    ChatMessage[]
  >([]);

  const abortRef =
    useRef<AbortController | null>(null);

  const messagesEndRef =
    useRef<HTMLDivElement | null>(null);

  // Auto scroll whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  async function handleSend() {
    if (!question.trim() || loading) {
      return;
    }

    const userMessage: ChatMessage = {
      role: "user",
      content: question.trim(),
    };

    const assistantMessage: ChatMessage = {
      role: "assistant",
      content: "",
    };

    const conversation: ChatMessage[] = [
      ...messages,
      userMessage,
    ];

    // Show user message immediately
    setMessages([
      ...conversation,
      assistantMessage,
    ]);

    setQuestion("");
    setLoading(true);

    const controller =
      new AbortController();

    abortRef.current = controller;

    try {
      await streamChatWithAI(
        {
          projectPath,
          currentFile,
          messages: conversation,
        },
        (chunk) => {
          setMessages((prev) => {
            const updated = [...prev];

            const last =
              updated[updated.length - 1];

            if (
              last &&
              last.role === "assistant"
            ) {
              updated[
                updated.length - 1
              ] = {
                ...last,
                content:
                  last.content + chunk,
              };
            }

            return updated;
          });
        },
        controller.signal
      );
    } catch (error) {
      if (
        error instanceof DOMException &&
        error.name === "AbortError"
      ) {
        console.log(
          "Generation cancelled."
        );
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              error instanceof Error
                ? error.message
                : "Unknown error",
          },
        ]);
      }
    } finally {
      abortRef.current = null;
      setLoading(false);
    }
  }

  function handleStop() {
    abortRef.current?.abort();
  }

  return (
    <div className="ai-chat">
      <div className="ai-header">
        🤖 AI Assistant
      </div>

      <div className="ai-messages">
        {messages.length === 0 ? (
          <div className="ai-placeholder">
            Ask anything about your repository...
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`ai-message ${message.role}`}
            >
              <strong>
                {message.role === "user"
                  ? "You"
                  : "AI"}
                :
              </strong>

              <div>
                {message.role ===
                "assistant" ? (
                  <MarkdownMessage
                    content={
                      loading &&
                      index ===
                        messages.length - 1
                        ? `${message.content}▌`
                        : message.content
                    }
                  />
                ) : (
                  message.content
                )}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="ai-placeholder">
            Generating response...
          </div>
        )}

        {/* Auto-scroll anchor */}
        <div ref={messagesEndRef} />
      </div>

      <div className="ai-input">
        <textarea
          rows={4}
          placeholder="Ask a question..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();

              if (!loading) {
                handleSend();
              }
            }
          }}
          disabled={loading}
        />

        {loading ? (
          <button onClick={handleStop}>
            Stop
          </button>
        ) : (
          <button
            onClick={handleSend}
            disabled={!question.trim()}
          >
            Send
          </button>
        )}
      </div>
    </div>
  );
}