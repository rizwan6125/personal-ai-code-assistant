import type {
  FileNode,
  ChatResponse,
  ChatServiceRequest,
  SearchMatch,
  SearchResult,
} from "@personal-ai/shared";

export interface EditRequest {
  projectPath: string;
  file: string;
  content: string;
  instruction: string;
}

export interface PatchOperation {
  type:
    | "insert"
    | "replace"
    | "delete";

  start: number;
  end: number;

  text: string;

  reason?: string;
}

export interface Patch {
  file: string;
  operations: PatchOperation[];
  summary?: string;
}

export interface EditResult {
  patches: Patch[];
  preview: string;
  valid: boolean;
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "http://localhost:3001";

/**
 * Generic API request helper.
 */
export async function apiRequest<T>(
  endpoint: string,
  body: unknown
): Promise<T> {
  console.log("🌐 API Request");
  console.log("URL:", `${API_BASE_URL}${endpoint}`);
  console.log("Body:", body);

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

  console.log("Status:", response.status);

  const data = await response.json();

  console.log("Response:", data);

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
    projectPath,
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
 * Save a file.
 */
export async function saveFile(
  filePath: string,
  content: string
): Promise<void> {
  await apiRequest("/file/save", {
    path: filePath,
    content,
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
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        ...request,
        stream: true,
      }),
      signal,
    }
  );

  if (!response.ok) {
    let message =
      "Streaming request failed.";

    try {
      const error =
        await response.json();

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

  const reader =
    response.body.getReader();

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

    const events =
      buffer.split("\n\n");

    buffer = events.pop() ?? "";

    for (const event of events) {
      if (
        !event.startsWith("data:")
      ) {
        continue;
      }

      const json = event
        .replace(/^data:\s*/, "")
        .trim();

      if (!json) {
        continue;
      }

      const chunk = JSON.parse(
        json
      ) as {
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

/**
 * Request an AI edit preview.
 */
export async function editCode(
  request: EditRequest
): Promise<EditResult> {
  return apiRequest<EditResult>(
    "/edit",
    request
  );
}