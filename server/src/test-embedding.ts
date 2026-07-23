import { OllamaEmbeddingProvider } from "./services/embeddings/providers";

async function main() {
  const provider = new OllamaEmbeddingProvider();

  const embedding = await provider.generateEmbedding(
    "function authenticateUser() {}"
  );

  console.log("Model:", embedding.model);
  console.log("Vector Length:", embedding.vector.length);
  console.log(
    "First 10 values:",
    embedding.vector.slice(0, 10)
  );
}

main().catch(console.error);