import type { Response } from "express";
import { Router } from "express";

import { assistantService } from "../services/assistant/AssistantService";

/**
 * Narrow contract required by this router.
 */
type AssistantApi = Pick<
  typeof assistantService,
  "handle" | "stream"
>;

function getErrorMessage(
  error: unknown
): string {
  return error instanceof Error
    ? error.message
    : "Unknown error";
}

function getStatusCode(
  error: unknown
): number {
  const message =
    getErrorMessage(error).toLowerCase();

  if (
    message.includes("required") ||
    message.includes("invalid") ||
    message.includes("missing")
  ) {
    return 400;
  }

  if (message.includes("timeout")) {
    return 504;
  }

  if (
    message.includes("unavailable") ||
    message.includes("connection")
  ) {
    return 503;
  }

  return 500;
}

/**
 * Streams assistant responses using
 * Server-Sent Events (SSE).
 */
async function streamResponse(
  assistant: Pick<
    AssistantApi,
    "stream"
  >,
  request: Parameters<
    AssistantApi["stream"]
  >[0],
  res: Response
): Promise<void> {
  res.setHeader(
    "Content-Type",
    "text/event-stream"
  );

  res.setHeader(
    "Cache-Control",
    "no-cache"
  );

  res.setHeader(
    "Connection",
    "keep-alive"
  );

  res.flushHeaders?.();

  try {
    for await (const chunk of assistant.stream(
      request
    )) {
      res.write(
        `data: ${JSON.stringify(
          chunk
        )}\n\n`
      );
    }

    res.write(
      `data: ${JSON.stringify({
        done: true,
      })}\n\n`
    );

    res.end();
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
  console.error(
    "STREAM ERROR:",
    error
  );
}

    res.write("event: error\n");

    res.write(
      `data: ${JSON.stringify({
        message:
          getErrorMessage(error),
      })}\n\n`
    );

    res.end();
  }
}

/**
 * Creates the assistant router.
 */
export function createAssistantRouter(
  assistant: AssistantApi =
    assistantService
): Router {
  const router = Router();

  router.post(
    "/",
    async (req, res) => {
      if (
        process.env.NODE_ENV ===
        "development"
      ) {
        console.log(
          "\n========== ASSISTANT REQUEST =========="
        );

        console.dir(req.body, {
          depth: null,
        });

        console.log(
          "=======================================\n"
        );
      }

      try {
        if (req.body.stream) {
          await streamResponse(
            assistant,
            req.body,
            res
          );

          return;
        }

        const response =
          await assistant.handle(
            req.body
          );

        res.json(response);
      } catch (error) {
        if (process.env.NODE_ENV !== "test") {
  console.error(
    "ASSISTANT ERROR:",
    error
  );
}

        res
          .status(
            getStatusCode(error)
          )
          .json({
            message:
              getErrorMessage(error),
          });
      }
    }
  );

  return router;
}

/**
 * Shared router instance.
 */
export default createAssistantRouter();