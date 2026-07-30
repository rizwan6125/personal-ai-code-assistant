import type {
  ChatMessage,
  ChatServiceRequest,
} from "@personal-ai/shared";

export function userMessage(
  content: string
): ChatMessage {
  return {
    role: "user",
    content,
  };
}

export function assistantMessage(
  content: string
): ChatMessage {
  return {
    role: "assistant",
    content,
  };
}

export function systemMessage(
  content: string
): ChatMessage {
  return {
    role: "system",
    content,
  };
}

export function toolMessage(
  content: string
): ChatMessage {
  return {
    role: "tool",
    content,
  };
}

export function createRequest(
  messages: ChatMessage[],
  options?: Partial<
    Omit<ChatServiceRequest, "messages">
  >
): ChatServiceRequest {
  return {
    messages,
    projectPath: "/project",
    stream: false,
    ...options,
  };
}