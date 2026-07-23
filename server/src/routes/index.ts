import { Router } from "express";

import { scanDirectory } from "../services/scanner";
import {
  buildFileIndex,
  projectStore,
} from "../services/indexing";

import { embeddingService } from "../services/embeddings";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { path: projectPath } = req.body;

    console.log("\n========== INDEX REQUEST ==========");
    console.log("Request Body:");
    console.dir(req.body, { depth: null });
    console.log("===================================\n");

    if (!projectPath) {
      return res.status(400).json({
        message: "Project path is required.",
      });
    }

    console.log("📂 Scanning project...");
    const tree = await scanDirectory(projectPath);

    console.log("📑 Building file index...");
    const index = await buildFileIndex(tree);

    console.log("💾 Storing project index...");
    projectStore.replace(projectPath, index);

    console.log("\n========== PROJECT STORE ==========");
    console.log("Stored Project :", projectPath);
    console.log("Projects       :", projectStore.getProjects());
    console.log(
      "Has Project    :",
      projectStore.has(projectPath)
    );
    console.log(
      "Indexed Files  :",
      index.size()
    );
    console.log("===================================\n");

    console.log("🧠 Generating embeddings...");
    await embeddingService.indexProject(projectPath);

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