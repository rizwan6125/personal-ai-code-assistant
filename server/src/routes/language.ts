import { Router } from "express";

import type {
  DefinitionRequest,
} from "@personal-ai/shared";

import { definitionService } from "../services/code-intelligence/DefinitionService";

const router = Router();

router.post(
  "/definition",
  (req, res) => {

    const body =
      req.body as DefinitionRequest;

    const definition =
      definitionService.getDefinition(
        body.projectPath,
        body.filePath,
        body.position
      );

    res.json(definition);
  }
);

export default router;