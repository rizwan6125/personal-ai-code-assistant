# AI Context

## Project

Personal AI Code Assistant

---

# Project Goal

Build a desktop AI-powered code assistant that understands an entire software project and provides project-aware development assistance.

Unlike ChatGPT or Copilot, the assistant should maintain project context by scanning, indexing, searching, and understanding the complete codebase before interacting with an LLM.

This is **not** intended to clone Cursor or GitHub Copilot. The focus is on creating a modular, extensible AI development environment.

---

# Current Progress

Current Phase

**Phase 6 – Search Engine (Debugging & Completion)**

Overall Progress

- ✅ Phase 1 – Project Setup
- ✅ Phase 2 – Backend Foundation
- ✅ Phase 3 – Recursive Scanner
- ✅ Phase 4 – Explorer & File Viewer
- ✅ Phase 5 – Project Indexing
- 🟡 Phase 6 – Search Engine (Debugging)
- ⬜ Phase 7 – AI Context Builder
- ⬜ Phase 8 – Embeddings
- ⬜ Phase 9 – LLM Integration

---

# Technology Stack

## Frontend

- React
- Vite
- TypeScript

## Desktop

- Tauri

## Backend

- Node.js
- Express
- TypeScript

## Planned

- Tree-sitter
- SQLite
- Embedding Model
- OpenAI API / Ollama
- Vector Search

---

# Current Architecture

```
React + Tauri Desktop
          │
          ▼
     API Services
          │
          ▼
   Express Backend
          │
 ┌────────┼────────┬───────────┬──────────┐
 ▼        ▼        ▼           ▼
Scanner  Indexer  Search   File Reader
 │         │        │           │
 └─────────┴────────┴───────────┘
                │
                ▼
        Local File System
```

### Backend Responsibilities

- Scan project directories
- Read file contents
- Build project index
- Search indexed files
- Generate project statistics
- Future AI services

### Frontend Responsibilities

- Explorer
- File Viewer
- Search UI
- IDE Layout
- User interactions

Business logic remains exclusively inside the backend.

---

# Backend Features

## Scanner

Completed

- Recursive directory traversal
- Ignore rules
- Folder-first sorting
- Cross-platform relative paths
- Returns FileNode tree

Ignored folders

- node_modules
- .git
- dist
- build
- .next
- coverage

---

## File Reader

Completed

- Read file contents
- Open selected files

---

## Project Index

Completed

Multiple indexes

- Absolute path
- File name
- File extension

Capabilities

- Fast lookup
- Project statistics
- Shared project store

---

## Search

Completed

- Filename search
- Partial filename search
- Search API

Currently debugging

- Shared ProjectIndex instance
- Search synchronization

---

# Frontend Features

Completed

- IDE Layout
- Recursive Explorer
- ExplorerNode
- Folder expand/collapse
- File selection
- Selected file highlighting
- File Viewer
- Search Bar
- Search Results
- Search → File Viewer integration
- Auto-scroll selected file
- Auto-expand parent folders

---

# Current Data Models

## FileType

```ts
FILE
DIRECTORY
```

## FileNode

```ts
name
path
relativePath
type
children?
```

## IndexedFile

```ts
name
path
relativePath
extension
size
lastModified
```

## SearchResult

```ts
name
path
relativePath
```

---

# API Endpoints

```
GET  /health
POST /scan
POST /index
POST /search
POST /file
```

---

# Folder Structure

```
apps/
└── desktop/
    ├── components/
    │   ├── Explorer/
    │   ├── FileViewer/
    │   ├── IDELayout/
    │   ├── SearchBar/
    │   └── SearchResults/
    │
    ├── services/
    └── types/

server/
└── src/
    ├── routes/
    │   ├── health.ts
    │   ├── scan.ts
    │   ├── index.ts
    │   ├── search.ts
    │   └── file.ts
    │
    ├── services/
    │   ├── scanner/
    │   ├── indexing/
    │   ├── search/
    │   └── file/
    │
    └── types/

docs/
packages/
```

---

# Coding Standards

Always follow

- Clean Architecture
- Single Responsibility Principle
- Separation of Concerns
- Modular Services
- Reusable Components
- Strong TypeScript typing
- Small incremental changes

Avoid unnecessary complexity.

Version 1 should prioritize maintainability over optimization.

---

# Development Style

When continuing development

1. Review existing implementation.
2. Preserve current architecture.
3. Explain architectural decisions.
4. Implement one feature at a time.
5. Verify before proceeding.
6. Prefer reusable abstractions.
7. Keep frontend focused on UI.
8. Keep backend responsible for business logic.

---

# Current Investigation

Current issue

Project indexing is not shared correctly.

Observed behavior

- `/index` completes successfully.
- `/search` reports `Indexed files: 0`.
- Search returns no results.
- Explorer auto-expansion from search is affected.

Currently verifying

- Shared ProjectIndex singleton
- projectStore.ts
- Index population
- Search route
- Relative path consistency

---

# Next Milestone

Complete Phase 6

- Fix shared ProjectIndex.
- Complete search workflow.
- Synchronize Explorer and Search.
- Ensure auto-expand works for search results.

---

# Future Roadmap

## Phase 7

AI Context Builder

- Read project files
- Chunk source code
- Extract metadata
- Dependency graph
- Project summary

## Phase 8

Embeddings

- Vector database
- Semantic search
- Similar file retrieval

## Phase 9

LLM Integration

- Project-aware AI chat
- Code explanation
- Refactoring assistance
- Code generation
- Project memory

---

# Resume Instructions

When continuing development

- Review the existing architecture first.
- Continue from the current phase.
- Do not redesign completed features.
- Keep changes incremental.
- Preserve Clean Architecture.
- Ensure Explorer, Search, and File Viewer remain synchronized.
- Normalize project paths consistently.
- Verify implementations before moving to the next milestone.