import { useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Prism as SyntaxHighlighter,
} from "react-syntax-highlighter";

import {
  prism,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";

import { useTheme } from "../../context/ThemeContext";

interface MarkdownMessageProps {
  content: string;
}

export default function MarkdownMessage({
  content,
}: MarkdownMessageProps) {
  const { theme } = useTheme();

  const [copiedLanguage, setCopiedLanguage] =
    useState<string | null>(null);

  async function copyCode(
    code: string,
    language: string
  ) {
    try {
      await navigator.clipboard.writeText(
        code
      );

      setCopiedLanguage(language);

      setTimeout(() => {
        setCopiedLanguage(null);
      }, 1500);
    } catch (error) {
      console.error(
        "Copy failed:",
        error
      );
    }
  }

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({
          children,
          className,
        }) {
          const match =
            /language-(\w+)/.exec(
              className ?? ""
            );

          const language =
            match?.[1] ?? "text";

          const code = String(
            children
          ).replace(/\n$/, "");

          if (!match) {
            return (
              <code className={className}>
                {children}
              </code>
            );
          }

          return (
            <div className="code-block">
              <div className="code-header">
                <span>{language}</span>

                <button
                  type="button"
                  onClick={() => {
                    void copyCode(
                      code,
                      language
                    );
                  }}
                >
                  {copiedLanguage ===
                  language
                    ? "✅ Copied"
                    : "📋 Copy"}
                </button>
              </div>

              <SyntaxHighlighter
                language={language}
                style={
                  theme === "dark"
                    ? vscDarkPlus
                    : prism
                }
                PreTag="div"
              >
                {code}
              </SyntaxHighlighter>
            </div>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}