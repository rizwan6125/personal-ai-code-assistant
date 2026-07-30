import { Router } from "express";

import { editService } from "../services/edit/EditService";

const router = Router();

/**
 * Preview AI-generated edits.
 */
router.post("/", async (req, res) => {
  try {
    const result =
      await editService.edit(
        req.body
      );

    res.json(result);
  } catch (error) {
    console.error(
      "EDIT ERROR:",
      error
    );

    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Unknown error",
    });
  }
});

export default router;