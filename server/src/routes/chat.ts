import { Router } from "express";

import { ChatService } from "../services/llm";

const router = Router();

const chatService = new ChatService();

router.post("/", async (req, res) => {
  console.log("\n========== CHAT REQUEST ==========");
  console.dir(req.body, { depth: null });
  console.log("==================================\n");

  try {
    // -----------------------------
    // Streaming Mode
    // -----------------------------
    if (req.body.stream) {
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

      // Flush headers immediately
      res.flushHeaders?.();

      try {
        for await (const chunk of chatService.stream(
          req.body
        )) {
          res.write(
            `data: ${JSON.stringify(chunk)}\n\n`
          );
        }

        // Signal completion
        res.write(
          `data: ${JSON.stringify({
            done: true,
          })}\n\n`
        );

        res.end();
      } catch (error) {
        console.error(
          "STREAM ERROR:",
          error
        );

        res.write(
          `event: error\n`
        );

        res.write(
          `data: ${JSON.stringify({
            message:
              error instanceof Error
                ? error.message
                : "Unknown error",
          })}\n\n`
        );

        res.end();
      }

      return;
    }

    // -----------------------------
    // Normal Chat
    // -----------------------------
    const response =
      await chatService.chat(req.body);

    res.json(response);
  } catch (error) {
    console.error("CHAT ERROR:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Unknown error";

    res.status(400).json({
      message,
    });
  }
});

export default router;