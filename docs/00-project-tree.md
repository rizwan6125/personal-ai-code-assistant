# Current Folder Structure

```text
personal-ai-code-assistant/
│
├── apps/
│   └── desktop/
│       ├── src/
│       │   ├── components/
│       │   │
│       │   ├── Explorer/
│       │   │   ├── Explorer.tsx
│       │   │   ├── ExplorerNode.tsx
│       │   │   └── Explorer.css
│       │   │
│       │   ├── FileViewer/
│       │   │   ├── FileViewer.tsx
│       │   │   └── FileViewer.css
│       │   │
│       │   ├── IDELayout/
│       │   │   ├── IDELayout.tsx
│       │   │   └── IDELayout.css
│       │   │
│       │   ├── SearchBar/
│       │   │   ├── SearchBar.tsx
│       │   │   └── SearchBar.css
│       │   │
│       │   ├── SearchResults/
│       │   │   ├── SearchResults.tsx
│       │   │   └── SearchResults.css
│       │   │
│       │   └── Chat/                     (Phase 10)
│       │       ├── Chat.tsx
│       │       ├── ChatMessage.tsx
│       │       └── Chat.css
│       │
│       ├── layouts/
│       │   └── IDELayout.tsx
│       │
│       ├── services/
│       │   ├── api.ts
│       │   └── chat.ts                  (Phase 10)
│       │
│       ├── hooks/
│       │
│       ├── contexts/
│       │
│       ├── types/
│       │
│       ├── App.tsx
│       └── main.tsx
│
│       └── src-tauri/
│           ├── capabilities/
│           ├── icons/
│           ├── Cargo.toml
│           ├── tauri.conf.json
│           └── build.rs
│
├── server/
│   ├── src/
│   │
│   ├── routes/
│   │   ├── health.ts
│   │   ├── scan.ts
│   │   ├── file.ts
│   │   ├── index.ts
│   │   ├── search.ts
│   │   ├── retrieval.ts
│   │   └── chat.ts                    (Phase 10)
│   │
│   ├── services/
│   │
│   │   ├── scanner/
│   │   │   ├── ignore.ts
│   │   │   ├── scanner.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── file/
│   │   │   ├── readFile.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── search/
│   │   │   ├── searchFiles.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── indexing/
│   │   │   ├── FileIndex.ts
│   │   │   ├── ProjectIndexStore.ts
│   │   │   ├── buildFileIndex.ts
│   │   │   ├── statistics.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── retrieval/
│   │   │   ├── QueryAnalyzer.ts
│   │   │   ├── ProjectVocabulary.ts
│   │   │   ├── Retriever.ts
│   │   │   ├── KeywordRetriever.ts
│   │   │   ├── ContextBuilder.ts
│   │   │   ├── RetrievalService.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── context/
│   │   │   ├── buildAIContext.ts
│   │   │   ├── chunkText.ts
│   │   │   ├── createChunks.ts
│   │   │   ├── createContextFile.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── embeddings/
│   │   │   ├── EmbeddingProvider.ts
│   │   │   ├── DummyEmbeddingProvider.ts
│   │   │   ├── VectorIndex.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── llm/                        (Phase 10)
│   │   │   ├── providers/
│   │   │   ├── factory/
│   │   │   ├── prompt/
│   │   │   └── index.ts
│   │   │
│   │   ├── chat/                       (Phase 10)
│   │   │   ├── ChatService.ts
│   │   │   └── index.ts
│   │   │
│   │   └── index.ts
│   │
│   └── package.json
│
├── packages/
│   └── shared/
│       ├── src/
│       │
│       ├── index.ts
│       │
│       ├── types/
│       │   ├── FileNode.ts
│       │   ├── FileType.ts
│       │   ├── IndexedFile.ts
│       │   ├── ProjectStats.ts
│       │   ├── SearchResult.ts
│       │   ├── SearchMatch.ts
│       │   ├── AIContext.ts
│       │   ├── ContextFile.ts
│       │   ├── CodeChunk.ts
│       │   ├── Embedding.ts
│       │   ├── EmbeddingChunk.ts
│       │   ├── RetrievalResult.ts
│       │   └── RetrievalStatistics.ts
│       │
│       ├── dist/
│       │
│       ├── package.json
│       ├── tsconfig.json
│       └── tsup.config.ts
│
├── docs/
│   ├── 00-project-tree.md
│   ├── 01-project-context.md
│   ├── 02-architecture.md
│   ├── 03-development-log.md
│   ├── 04-next-milestone.md
│   ├── 05-decisions.md
│   ├── 06-roadmap.md
│   ├── 07-session-context.md
│   └── 08-ai-context.md
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```