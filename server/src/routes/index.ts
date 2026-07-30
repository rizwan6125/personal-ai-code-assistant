import { Router } from "express";

import { projectStore } from "../services/indexing";
import { projectIndexer } from "../services/indexing/ProjectIndexer";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { projectPath } = req.body;

    console.log("\n========== INDEX REQUEST ==========");
    console.log("Request Body:");
    console.dir(req.body, { depth: null });
    console.log("===================================\n");

    if (!projectPath) {
      return res.status(400).json({
        message: "Project path is required.",
      });
    }

    console.log("🚀 Indexing project...");

    const { index } =
      await projectIndexer.indexProject(
        projectPath
      );

    console.log("\n========== PROJECT STORE ==========");
    console.log("Stored Project :", projectPath);
    console.log(
      "Projects       :",
      projectStore.getProjects()
    );
    console.log(
      "Has Project    :",
      projectStore.has(projectPath)
    );
    console.log(
      "Indexed Files  :",
      index.size()
    );
    console.log("===================================\n");

    console.log("✅ Indexing complete.\n");

    return res.json({
      message: "Project indexed successfully.",
      project: projectPath,
      files: index.size(),
    });
  } catch (error) {
    console.error("\n❌ INDEX ERROR");
    console.error(error);

    return res.status(500).json({
      message: "Failed to index project.",
    });
  }
});

export default router;