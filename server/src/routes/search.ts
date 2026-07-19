import { Router } from "express";

import { searchFiles } from "../services/search";
import {
  buildFileIndex,
  projectStore,
} from "../services/indexing";

const router = Router();

router.post("/", (req, res) => {
  const index = projectStore.get();

  console.log("Indexed files:", index.size());

  const { query } = req.body;

  if (!query) {
    return res.status(400).json({
      message: "Search query is required.",
    });
  }

  const results = searchFiles(index, query);

  return res.json(results);
});

export default router;