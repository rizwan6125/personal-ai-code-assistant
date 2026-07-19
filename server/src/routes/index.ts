import { Router } from "express";

import { scanDirectory } from "../services/scanner";
import { buildFileIndex } from "../services/indexing";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({
        message: "Project path is required.",
      });
    }

    const tree = await scanDirectory(path);
    const index = await buildFileIndex(tree);

    return res.json({
      message: "Project indexed successfully.",
      files: index.size(),
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to index project.",
    });
  }
});

export default router;