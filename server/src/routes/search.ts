import { Router } from "express";

import { searchFiles } from "../services/search";
import { projectIndex } from "../services/indexing";

const router = Router();

router.post("/", (req, res) => {
    console.log("Indexed files:", projectIndex.size());
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({
      message: "Search query is required.",
    });
  }

  const results = searchFiles(projectIndex, query);

  return res.json(results);
});

export default router;