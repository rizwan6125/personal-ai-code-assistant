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
│       │   ├── services/
│       │   │   ├── api.ts
│       │   │   ├── scan.ts
│       │   │   ├── file.ts
│       │   │   ├── index.ts
│       │   │   └── search.ts
│       │   │
│       │   ├── types/
│       │   │   ├── FileNode.ts
│       │   │   ├── FileType.ts
│       │   │   └── SearchResult.ts
│       │   │
│       │   ├── App.tsx
│       │   └── main.tsx
│       │
│       └── src-tauri/
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── health.ts
│   │   │   ├── scan.ts
│   │   │   ├── file.ts
│   │   │   ├── index.ts
│   │   │   └── search.ts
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
│   │   │   └── indexing/
│   │   │       ├── IndexedFile.ts
│   │   │       ├── ProjectIndex.ts
│   │   │       ├── projectStore.ts
│   │   │       ├── indexProject.ts
│   │   │       ├── generateProjectStats.ts
│   │   │       └── index.ts
│   │   │
│   │   ├── types/
│   │   │   ├── FileNode.ts
│   │   │   ├── FileType.ts
│   │   │   ├── IndexedFile.ts
│   │   │   └── SearchResult.ts
│   │   │
│   │   └── index.ts
│   │
│   └── package.json
│
├── packages/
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
└── README.md
```