import type { AIWorkflowResponse } from "../../services/ai";

interface AIResponseViewProps {
  response: AIWorkflowResponse | null;
  loading?: boolean;
}

export function AIResponseView({
  response,
  loading = false,
}: AIResponseViewProps) {
  if (loading) {
    return <div>Thinking...</div>;
  }

  if (!response) {
    return (
      <div>
        Ask the AI something to get started.
      </div>
    );
  }

  return (
    <div className="ai-response-view">
      <pre>{response.markdown}</pre>
    </div>
  );
}