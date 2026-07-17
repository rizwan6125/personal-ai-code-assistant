import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.js";
import scanRouter from "./routes/scan.js";

import fileRouter from "./routes/file.js";

import indexRouter from "./routes/index.js";

import searchRouter from "./routes/search.js";

const app = express();

const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/health", healthRouter);
app.use("/scan", scanRouter);
app.use("/file", fileRouter);
app.use("/index", indexRouter);
app.use("/search", searchRouter);

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});