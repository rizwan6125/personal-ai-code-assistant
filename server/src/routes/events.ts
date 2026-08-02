import { Router } from "express";

import { fileWatcherEventHub } from "../services/file-watcher/FileWatcherEventHub";

const router = Router();

router.get("/", (req, res) => {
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

  res.flushHeaders();

  res.write(":\n\n");

  fileWatcherEventHub.addClient(res);

  console.log(
    `[SSE] Client connected (${fileWatcherEventHub.getClientCount()})`
  );

  req.on("close", () => {
    console.log(
      `[SSE] Client disconnected (${fileWatcherEventHub.getClientCount()})`
    );
  });
});

export default router;