import { Router } from "express";

import {
  readFile,
  writeFile,
} from "../services/file";

import { incrementalIndexer } from "../services/indexing/IncrementalIndexer";
import { embeddingService } from "../services/embeddings";

const router = Router();

/**
 * Read a file.
 */
router.post("/", async (req, res) => {
  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({
        message: "File path is required.",
      });
    }

    const content = await readFile(path);

    return res.json({
      path,
      content,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to read file.",
    });
  }
});

/**
 * Save a file.
 */
router.post("/save", async (req, res) => {
  try {
    const { path, content, projectPath } = req.body;

    if (!path) {
      return res.status(400).json({
        message: "File path is required.",
      });
    }

    if (typeof content !== "string") {
      return res.status(400).json({
        message: "File content is required.",
      });
    }

    await writeFile(path, content);

    // Refresh AI indexes if a project path is available.
    if (projectPath) {
      try {
        await incrementalIndexer.reindexFile(
          projectPath,
          path
        );

        await embeddingService.indexFile(
          projectPath,
          path
        );
      } catch (error) {
        console.error(
          "Failed to refresh AI indexes:",
          error
        );
      }
    }

    return res.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to save file.",
    });
  }
});

export default router;