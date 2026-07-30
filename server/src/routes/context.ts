import { Router } from "express";

import { projectIndexer } from "../services/indexing/ProjectIndexer";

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

    // Build (or rebuild) the complete project index.
    const { index } =
      await projectIndexer.indexProject(
        path
      );

    // Generate AI Context.
    const context =
      await buildProjectContext(
        path,
        index
      );

    return res.json(context);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message:
        "Failed to build project context.",
    });
  }
});

export default router;