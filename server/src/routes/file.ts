import { Router } from "express";

import { readFile } from "../services/file";

const router = Router();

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

export default router;