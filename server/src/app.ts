import "dotenv/config";

import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.js";
import scanRouter from "./routes/scan.js";
import fileRouter from "./routes/file.js";
import indexRouter from "./routes/index.js";
import searchRouter from "./routes/search.js";
import contextRoute from "./routes/context";
import embeddingsRoute from "./routes/embeddings";
import editRouter from "./routes/edit.js";
import languageRouter from "./routes/language";
import eventsRouter from "./routes/events";

import {
  createAssistantRouter,
} from "./routes/chat.js";

import {
  assistantService,
} from "./services/assistant/AssistantService";

type AppDependencies = {
  assistant?: typeof assistantService;
};

export function createApp(
  {
    assistant = assistantService,
  }: AppDependencies = {}
) {
  const app = express();

  app.use(
    cors({
      origin:
        process.env.FRONTEND_URL ??
        "http://localhost:5173",
    })
  );

  app.use(express.json());

  app.use("/health", healthRouter);
  app.use("/scan", scanRouter);
  app.use("/file", fileRouter);
  app.use("/index", indexRouter);
  app.use("/search", searchRouter);
  app.use("/context", contextRoute);
  app.use("/embeddings", embeddingsRoute);

  app.use(
    "/chat",
    createAssistantRouter(
      assistant
    )
  );

  app.use("/edit", editRouter);
  app.use("/language", languageRouter);

  // Server-Sent Events
  app.use("/events", eventsRouter);

  return app;
}

export default createApp();