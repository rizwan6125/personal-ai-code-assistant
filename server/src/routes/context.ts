import { Router } from "express";

import { scanDirectory } from "../services/scanner";

import {
  buildFileIndex,
  projectStore,
} from "../services/indexing";

import { buildProjectContext } from "../services/context";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({
        message: "Project path is required.",
      });
    }

    // Scan the project
    const tree = await scanDirectory(path);

    // Build the shared index
    await buildFileIndex(tree);

    // Get the shared project index
    const index = projectStore.get();

    // Generate AI Context
    const context = await buildProjectContext(
      path,
      index
    );

    return res.json(context);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to build project context.",
    });
  }
});

export default router;