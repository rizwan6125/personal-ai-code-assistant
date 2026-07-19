import { Router } from "express";

import { scanDirectory } from "../services/scanner";

import {
  buildFileIndex,
  projectStore,
} from "../services/indexing";

import { buildProjectContext } from "../services/context";

import {
  buildEmbeddings,
  DummyEmbeddingProvider,
  semanticSearch,
  vectorStore,
} from "../services/embeddings";

const router = Router();

/**
 * POST /embeddings/index
 *
 * Scans the project, builds the project index,
 * generates the AI context, and creates embeddings.
 */
router.post("/index", async (req, res) => {
  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({
        message: "Project path is required.",
      });
    }

    // Scan project
    const tree = await scanDirectory(path);

    // Build keyword index
    await buildFileIndex(tree);

    // Get the shared project index
    const index = projectStore.get();

    // Build AI context
    const context = await buildProjectContext(
      path,
      index
    );

    // Generate embeddings
    const provider = new DummyEmbeddingProvider();

    await buildEmbeddings(
      context,
      provider,
      vectorStore
    );

    return res.status(200).json({
      message: "Embeddings generated successfully.",
      files: context.totalFiles,
      chunks: vectorStore.size(),
    });
  } catch (error) {
    console.error("Embedding indexing failed:", error);

    return res.status(500).json({
      message: "Failed to build embeddings.",
    });
  }
});

/**
 * POST /embeddings/search
 *
 * Performs semantic search using generated embeddings.
 */
router.post("/search", async (req, res) => {
  try {
    const { query, limit } = req.body;

    if (!query) {
      return res.status(400).json({
        message: "Search query is required.",
      });
    }

    if (vectorStore.size() === 0) {
      return res.status(400).json({
        message:
          "No embeddings available. Build embeddings first.",
      });
    }

    const provider = new DummyEmbeddingProvider();

    const results = await semanticSearch(
      query,
      provider,
      vectorStore,
      limit
    );

    return res.status(200).json({
      query,
      total: results.length,
      results,
    });
  } catch (error) {
    console.error("Semantic search failed:", error);

    return res.status(500).json({
      message: "Semantic search failed.",
    });
  }
});

export default router;