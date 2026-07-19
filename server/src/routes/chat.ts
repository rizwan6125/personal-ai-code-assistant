import { Router } from "express";

import { ChatService } from "../services/llm";

const router = Router();

const chatService = new ChatService();

router.post("/", async (req, res) => {
  try {
    const response = await chatService.chat(req.body);

    res.json(response);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unknown error";

    res.status(400).json({
      error: message,
    });
  }
});

export default router;