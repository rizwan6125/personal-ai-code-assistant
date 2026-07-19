# Current Folder Structure

```text
personal-ai-code-assistant/
│
├── apps/
│   └── desktop/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Explorer/
│       │   │   │   ├── Explorer.tsx
│       │   │   │   ├── ExplorerNode.tsx
│       │   │   │   └── Explorer.css
│       │   │   │
│       │   │   ├── FileViewer/
│       │   │   │   ├── FileViewer.tsx
│       │   │   │   └── FileViewer.css
│       │   │   │
│       │   │   ├── IDELayout/
│       │   │   │   ├── IDELayout.tsx
│       │   │   │   └── IDELayout.css
│       │   │   │
│       │   │   ├── SearchBar/
│       │   │   │   ├── SearchBar.tsx
│       │   │   │   └── SearchBar.css
│       │   │   │
│       │   │   └── SearchResults/
│       │   │       ├── SearchResults.tsx
│       │   │       └── SearchResults.css
│       │   │
│       │   ├── layouts/
│       │   │   └── IDELayout.tsx
│       │   │
│       │   ├── services/
│       │   │   └── api.ts
│       │   │
│       │   ├── App.tsx
│       │   └── main.tsx
│       │
│       └── src-tauri/
│           ├── capabilities/
│           ├── icons/
│           ├── Cargo.toml
│           ├── tauri.conf.json
│           └── build.rs
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── health.ts
│   │   │   ├── scan.ts
│   │   │   ├── file.ts
│   │   │   ├── index.ts
│   │   │   ├── search.ts
│   │   │   └── chat.ts                (Upcoming)
│   │   │
│   │   ├── services/
│   │   │   ├── scanner/
│   │   │   │   ├── ignore.ts
│   │   │   │   ├── scanner.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── file/
│   │   │   │   ├── readFile.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── search/
│   │   │   │   ├── searchFiles.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── indexing/
│   │   │   │   ├── ProjectIndex.ts
│   │   │   │   ├── projectStore.ts
│   │   │   │   ├── indexProject.ts
│   │   │   │   ├── generateProjectStats.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── context/
│   │   │   │   ├── buildAIContext.ts
│   │   │   │   ├── chunkText.ts
│   │   │   │   ├── createChunks.ts
│   │   │   │   ├── createContextFile.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── embeddings/
│   │   │   │   ├── EmbeddingProvider.ts
│   │   │   │   ├── DummyEmbeddingProvider.ts
│   │   │   │   ├── VectorIndex.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   └── llm/                   (Phase 9)
│   │   │       ├── providers/
│   │   │       ├── factory/
│   │   │       ├── prompt/
│   │   │       └── chat/
│   │   │
│   │   └── index.ts
│   │
│   └── package.json
│
├── packages/
│   └── shared/
│       ├── src/
│       │   ├── index.ts
│       │   │
│       │   └── types/
│       │       ├── AIContext.ts
│       │       ├── CodeChunk.ts
│       │       ├── ContextFile.ts
│       │       ├── Embedding.ts
│       │       ├── EmbeddingChunk.ts
│       │       ├── FileNode.ts
│       │       ├── FileType.ts
│       │       ├── IndexedFile.ts
│       │       ├── ProjectStats.ts
│       │       ├── SearchMatch.ts
│       │       └── SearchResult.ts
│       │
│       ├── dist/
│       │   ├── index.js
│       │   ├── index.d.ts
│       │   └── index.js.map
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