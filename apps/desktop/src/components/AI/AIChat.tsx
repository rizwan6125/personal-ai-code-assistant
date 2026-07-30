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
  initialPrompt?: string;
}

export default function AIChat({
  projectPath,
  currentFile,
  initialPrompt,
}: AIChatProps) {
  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [messages, setMessages] =
    useState<ChatMessage[]>([]);

  const [copiedIndex, setCopiedIndex] =
    useState<number | null>(null);

  const abortRef =
    useRef<AbortController | null>(
      null
    );

  const inputRef =
    useRef<HTMLTextAreaElement | null>(
      null
    );

  const messagesEndRef =
    useRef<HTMLDivElement | null>(
      null
    );

  const lastPromptRef =
    useRef<string | undefined>(
      undefined
    );

  /**
   * Auto focus input.
   */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /**
   * Auto scroll.
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  /**
   * Receive prompt from parent.
   */
  useEffect(() => {
    if (
      !initialPrompt ||
      initialPrompt ===
        lastPromptRef.current
    ) {
      return;
    }

    lastPromptRef.current =
      initialPrompt;

    setQuestion(initialPrompt);
  }, [initialPrompt]);

  /**
   * Automatically send external prompt.
   */
  useEffect(() => {
    if (
      question &&
      question === initialPrompt &&
      !loading
    ) {
      void handleSend();
    }
  }, [question]);

  async function handleSend() {
    if (!question.trim() || loading) {
      return;
    }

    const prompt =
      question.trim();

    const userMessage: ChatMessage = {
      role: "user",
      content: prompt,
    };

    const assistantMessage: ChatMessage =
      {
        role: "assistant",
        content: "",
      };

    const conversation = [
      ...messages,
      userMessage,
    ];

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
              updated[
                updated.length - 1
              ];

            if (
              last &&
              last.role ===
                "assistant"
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
        !(
          error instanceof
            DOMException &&
          error.name ===
            "AbortError"
        )
      ) {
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

  async function handleCopy(
    index: number,
    content: string
  ) {
    try {
      await navigator.clipboard.writeText(
        content
      );

      setCopiedIndex(index);

      setTimeout(() => {
        setCopiedIndex(null);
      }, 2000);
    } catch {
      console.error(
        "Failed to copy message."
      );
    }
  }

  return (
    <div className="ai-chat">
      <div className="ai-header">
        <span>
          🤖 AI Assistant
        </span>

        {loading && (
          <span className="ai-status">
            Thinking...
          </span>
        )}
      </div>

      <div className="ai-messages">
        {messages.length === 0 ? (
          <div className="ai-placeholder">
            <h3>
              👋 Welcome
            </h3>

            <p>
              Ask anything
              about your
              repository.
            </p>

            <ul>
              <li>
                Explain this
                file
              </li>

              <li>
                Review my
                architecture
              </li>

              <li>
                Find bugs
              </li>

              <li>
                Suggest
                improvements
              </li>

              <li>
                Generate unit
                tests
              </li>
            </ul>
          </div>
        ) : (
          messages.map(
            (
              message,
              index
            ) => (
              <div
                key={index}
                className={`ai-message ${message.role}`}
              >
                <div className="ai-message-header">
                  <strong>
                    {message.role ===
                    "user"
                      ? "You"
                      : "AI"}
                    :
                  </strong>

                  {message.role ===
                    "assistant" && (
                    <button
                      className="copy-button"
                      onClick={() =>
                        void handleCopy(
                          index,
                          message.content
                        )
                      }
                    >
                      {copiedIndex ===
                      index
                        ? "✅ Copied"
                        : "📋 Copy"}
                    </button>
                  )}
                </div>

                <div>
                  {message.role ===
                  "assistant" ? (
                    <MarkdownMessage
                      content={
                        loading &&
                        index ===
                          messages.length -
                            1
                          ? `${message.content}▌`
                          : message.content
                      }
                    />
                  ) : (
                    message.content
                  )}
                </div>
              </div>
            )
          )
        )}

        <div
          ref={messagesEndRef}
        />
      </div>

      <div className="ai-input">
        <textarea
          ref={inputRef}
          rows={4}
          value={question}
          placeholder="Ask a question..."
          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (
              e.key ===
                "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();

              if (!loading) {
                void handleSend();
              }
            }
          }}
          disabled={loading}
        />

        {loading ? (
          <button
            onClick={
              handleStop
            }
          >
            Stop
          </button>
        ) : (
          <button
            onClick={() =>
              void handleSend()
            }
            disabled={
              !question.trim()
            }
          >
            Send
          </button>
        )}
      </div>
    </div>
  );
}