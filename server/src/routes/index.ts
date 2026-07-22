import { Router } from "express";

import { scanDirectory } from "../services/scanner";
import {
  buildFileIndex,
  projectStore,
} from "../services/indexing";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { path: projectPath } = req.body;

    if (!projectPath) {
      return res.status(400).json({
        message: "Project path is required.",
      });
    }

    // Scan project
    const tree = await scanDirectory(projectPath);

    // Build fresh index
    const index = await buildFileIndex(tree);

    // Save index for this project
    projectStore.replace(projectPath, index);

    return res.json({
      message: "Project indexed successfully.",
      project: projectPath,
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