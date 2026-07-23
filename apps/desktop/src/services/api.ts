import type {
  FileNode,
  ChatResponse,
  ChatServiceRequest,
  SearchMatch,
  SearchResult,
} from "@personal-ai/shared";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Generic API request helper.
 */
async function apiRequest<T>(
  endpoint: string,
  body: unknown
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
  data.message ??
  data.error ??
  "Request failed."
);
  }

  return data as T;
}

/**
 * Scan a project directory.
 */
export async function scanProject(
  projectPath: string
): Promise<FileNode> {
  return apiRequest<FileNode>("/scan", {
    path: projectPath,
  });
}

/**
 * Build the project index.
 */
export async function indexProject(
  projectPath: string
) {
  return apiRequest("/index", {
    path: projectPath,
  });
}

/**
 * Read a file.
 */
export async function readFile(
  filePath: string
): Promise<{
  content: string;
}> {
  return apiRequest("/file", {
    path: filePath,
  });
}

/**
 * Keyword search.
 */
export async function searchFiles(
  query: string
): Promise<SearchResult[]> {
  return apiRequest("/search", {
    query,
  });
}

/**
 * Semantic search using vector embeddings.
 */
export async function semanticSearch(
  query: string,
  limit = 10
): Promise<{
  query: string;
  total: number;
  results: SearchMatch[];
}> {
  return apiRequest(
    "/embeddings/search",
    {
      query,
      limit,
    }
  );
}

/**
 * Chat with the AI assistant.
 */
export async function chatWithAI(
  request: ChatServiceRequest
): Promise<ChatResponse> {
  return apiRequest<ChatResponse>(
    "/chat",
    request
  );
}

/**
 * Stream chat responses from the backend.
 */
export async function streamChatWithAI(
  request: ChatServiceRequest,
  onChunk: (content: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/chat`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...request,
        stream: true,
      }),
      signal,
    }
  );

  if (!response.ok) {
    let message = "Streaming request failed.";

    try {
      const error = await response.json();
      message =
        error.message ??
        error.error ??
        message;
    } catch {
      // Ignore JSON parsing errors
    }

    throw new Error(message);
  }

  if (!response.body) {
    throw new Error(
      "Streaming response is empty."
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    const { done, value } =
      await reader.read();

    if (done) {
      break;
    }

    buffer += decoder.decode(value, {
      stream: true,
    });

    const events = buffer.split("\n\n");

    buffer = events.pop() ?? "";

    for (const event of events) {
      if (!event.startsWith("data:")) {
        continue;
      }

      const json = event
        .replace(/^data:\s*/, "")
        .trim();

      if (!json) {
        continue;
      }

      const chunk = JSON.parse(json) as {
        content?: string;
        done?: boolean;
      };

      if (chunk.done) {
        return;
      }

      if (chunk.content) {
        onChunk(chunk.content);
      }
    }
  }
}