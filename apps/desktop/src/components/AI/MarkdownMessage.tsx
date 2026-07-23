import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Prism as SyntaxHighlighter,
} from "react-syntax-highlighter";

import {
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";

interface MarkdownMessageProps {
  content: string;
}

export default function MarkdownMessage({
  content,
}: MarkdownMessageProps) {
  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code(props) {
          const { children, className } = props;

          const match = /language-(\w+)/.exec(
            className ?? ""
          );

          const language = match?.[1] ?? "text";

          const code = String(children).replace(
            /\n$/,
            ""
          );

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
                  onClick={() =>
                    copyCode(code)
                  }
                >
                  Copy
                </button>
              </div>

              <SyntaxHighlighter
                language={language}
                style={vscDarkPlus}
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