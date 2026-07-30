import { Router } from "express";
import { projectIndexer } from "../services/indexing/ProjectIndexer";

const router = Router();

// Development helper
router.get("/", (req, res) => {
  res.json({
    message: "Scan API is ready. Use POST /scan",
  });
});

router.post("/", async (req, res) => {
  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({
        message: "Project path is required",
      });
    }

    // Index the project instead of only scanning it
    const result = await projectIndexer.indexProject(path);

    // Return the tree to the frontend
    res.json(result.tree);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to scan project",
    });
  }
});

export default router;