import { useEffect, useRef, useState } from "react";

import "./AIInput.css";

interface AIInputProps {
  placeholder?: string;

  loading?: boolean;

  autoFocus?: boolean;

  initialValue?: string;

  submitOnEnter?: boolean;

  onSubmit(
    prompt: string
  ): Promise<void> | void;
}

export default function AIInput({
  placeholder = "Ask AI anything...",
  loading = false,
  autoFocus = true,
  initialValue = "",
  submitOnEnter = true,
  onSubmit,
}: AIInputProps) {
  const [prompt, setPrompt] =
    useState(initialValue);

  const textareaRef =
    useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setPrompt(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (autoFocus) {
      textareaRef.current?.focus();
    }
  }, [autoFocus]);

  async function handleSubmit() {
    const value = prompt.trim();

    if (!value || loading) {
      return;
    }

    await onSubmit(value);

    setPrompt("");

    textareaRef.current?.focus();
  }

  return (
    <div className="ai-input">
      <textarea
        ref={textareaRef}
        value={prompt}
        placeholder={placeholder}
        rows={3}
        disabled={loading}
        onChange={(event) =>
          setPrompt(
            event.target.value
          )
        }
        onKeyDown={(event) => {
          if (!submitOnEnter) {
            return;
          }

          if (
            event.key === "Enter" &&
            !event.shiftKey
          ) {
            event.preventDefault();

            void handleSubmit();
          }
        }}
      />

      <button
        type="button"
        onClick={() => {
          void handleSubmit();
        }}
        disabled={
          loading ||
          !prompt.trim()
        }
      >
        {loading
          ? "Generating..."
          : "Send"}
      </button>
    </div>
  );
}