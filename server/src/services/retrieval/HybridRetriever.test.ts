import { describe, expect, it } from "vitest";

import type {
  CodeChunk,
  Embedding,
  EmbeddingChunk,
  IndexedFile,
  SearchMatch,
} from "@personal-ai/shared";

import { FileIndex } from "../indexing";

import { HybridRetriever } from "./HybridRetriever";
import { KeywordRetriever } from "./KeywordRetriever";
import { QueryAnalyzer } from "./QueryAnalyzer";
import type { SemanticRetriever } from "./SemanticRetriever";

class FakeSemanticRetriever
  implements SemanticRetriever
{
  constructor(
    private readonly matches: SearchMatch[]
  ) {}

  async retrieve(): Promise<SearchMatch[]> {
    return this.matches;
  }
}

function createFile(
  name: string,
  extension = ".ts"
): IndexedFile {
  return {
    path: `/project/${name}${extension}`,
    relativePath: `${name}${extension}`,
    name,
    extension,
    size: 100,
    lastModified: Date.now(),
  };
}

function createMatch(
  file: IndexedFile,
  score = 0.95
): SearchMatch {
  const chunk: CodeChunk = {
    id: "chunk-1",
    index: 0,
    startLine: 1,
    endLine: 10,
    tokenCount: 20,
    content: "export class Example {}",
  };

  const embedding: Embedding = {
    model: "test",
    vector: [1, 0, 0],
  };

  const embeddingChunk: EmbeddingChunk = {
    id: "embedding-1",
    filePath: file.path,
    relativePath: file.relativePath,
    language: "typescript",
    chunk,
    embedding,
  };

  return {
    rank: 1,
    score,
    result: embeddingChunk,
  };
}

describe("HybridRetriever", () => {
  it("returns an empty array for an empty query", async () => {
    const index = new FileIndex();

    index.add(createFile("auth"));

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([])
    );

    const results =
      await retriever.retrieve(
        index,
        ""
      );

    expect(results).toEqual([]);
  });

  it("retrieves files using keyword search", async () => {
    const index = new FileIndex();

    const auth =
      createFile("authService");

    const user =
      createFile("userService");

    index.add(auth);
    index.add(user);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([])
    );

    const results =
      await retriever.retrieve(
        index,
        "auth"
      );

    expect(results).toHaveLength(1);
    expect(results[0]).toEqual(auth);
  });

  it("retrieves files using semantic search", async () => {
    const index = new FileIndex();

    const auth =
      createFile("authService");

    index.add(auth);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([
        createMatch(auth),
      ])
    );

    const results =
      await retriever.retrieve(
        index,
        "login"
      );

    expect(results).toHaveLength(1);
    expect(results[0]).toEqual(auth);
  });

  it("merges keyword and semantic matches", async () => {
    const index = new FileIndex();

    const auth =
      createFile("authService");

    index.add(auth);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([
        createMatch(auth),
      ])
    );

    const results =
      await retriever.retrieve(
        index,
        "auth"
      );

    expect(results).toHaveLength(1);
    expect(results[0]).toEqual(auth);
  });

  it("ignores semantic matches for unknown files", async () => {
    const index = new FileIndex();

    index.add(
      createFile("authService")
    );

    const unknown =
      createFile("missingFile");

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([
        createMatch(unknown),
      ])
    );

    const results =
      await retriever.retrieve(
        index,
        "missing"
      );

    expect(results).toEqual([]);
  });
});

describe("HybridRetriever (additional scenarios)", () => {
  it("respects the requested result limit", async () => {
    const index = new FileIndex();

    const auth = createFile("authService");
    const authApi = createFile("authApi");
    const authController = createFile("authController");

    index.add(auth);
    index.add(authApi);
    index.add(authController);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([])
    );

    const results = await retriever.retrieve(
      index,
      "auth",
      undefined,
      2
    );

    expect(results).toHaveLength(2);
  });

  

  it("deduplicates files returned by both keyword and semantic retrieval", async () => {
    const index = new FileIndex();

    const auth = createFile("authService");

    index.add(auth);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([
        createMatch(auth),
      ])
    );

    const results = await retriever.retrieve(
      index,
      "auth"
    );

    expect(results).toHaveLength(1);
    expect(results[0]).toEqual(auth);
  });

  it("uses explicitly supplied keywords instead of analyzed keywords", async () => {
    const index = new FileIndex();

    const auth = createFile("authService");
    const payment = createFile("paymentService");

    index.add(auth);
    index.add(payment);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([])
    );

    const results = await retriever.retrieve(
      index,
      "completely unrelated query",
      ["payment"]
    );

    expect(results).toHaveLength(1);
    expect(results[0]).toEqual(payment);
  });

  it("uses QueryAnalyzer when keywords are not supplied", async () => {
    const index = new FileIndex();

    const auth = createFile("authService");
    const payment = createFile("paymentService");

    index.add(auth);
    index.add(payment);

    const retriever = new HybridRetriever(
      new KeywordRetriever(),
      new QueryAnalyzer(),
      new FakeSemanticRetriever([])
    );

    const results = await retriever.retrieve(
      index,
      "Review the auth implementation"
    );

    expect(results).toHaveLength(1);
    expect(results[0]).toEqual(auth);
  });
});