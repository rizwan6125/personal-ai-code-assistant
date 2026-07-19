# Session Context

Last Updated

2026-07-19

---

# Project

Personal AI Code Assistant

---

# Current Phase

Phase 9 – LLM Integration Layer

---

# Current Status

## Backend

### Completed

- Express backend
- Health API
- Recursive directory scanner
- Ignore rules
- Project indexing
- Project statistics
- Search service
- File reader service
- AI Context Builder
- File chunking
- Project context generation
- Embedding abstraction
- Dummy embedding provider
- Vector index
- Semantic search foundation

### Current APIs

GET /health

POST /scan

POST /index

POST /search

POST /file

---

## Frontend

### Completed

- React + Vite
- Tauri setup
- API service layer
- IDE layout
- Explorer
- Recursive ExplorerNode
- File Viewer
- Search Bar
- Search Results
- File selection
- File highlighting
- Folder expand/collapse
- Auto-scroll selected file
- Auto-expand selected file path
- Search ↔ Explorer synchronization

---

# Current Architecture

Desktop (React + Tauri)
        │
        ▼
API Layer
        │
        ▼
Express Backend
        │
        ├──────────────────────────────────────────────┐
        ▼                                              ▼
 Scanner Service                              AI Context Builder
        │                                              │
        ▼                                              ▼
 Project Index                               Chunk Generator
        │                                              │
        ▼                                              ▼
 Search Service                             Embedding Provider
        │                                              │
        └──────────────────────┬───────────────────────┘
                               ▼
                         Semantic Search
                               │
                               ▼
                        Local File System

---

# Current Folder Structure

```text
apps/
│
└── desktop/

server/
│
└── src/
    ├── routes/
    ├── services/
    │   ├── scanner/
    │   ├── indexing/
    │   ├── search/
    │   ├── context/
    │   └── embeddings/
    └── ...

packages/
│
└── shared/
    ├── src/
    ├── dist/
    ├── package.json
    └── tsup.config.ts

docs/
```

---

# Completed Features

## Backend

- Project scanner
- Project indexing
- Search engine
- File reader
- AI Context Builder
- File chunking
- Project context generation
- Embedding interfaces
- Dummy embedding provider
- Vector index
- Semantic search foundation

## Frontend

- IDE layout
- Recursive Explorer
- File Viewer
- Search Bar
- Search Results
- Search → Explorer integration
- Auto-scroll selected file
- Auto-expand Explorer path
- Explorer synchronization

---

# Current Architecture Decisions

- npm Workspace monorepo
- Shared package (`packages/shared`)
- Shared domain models via `@personal-ai/shared`
- Clean Architecture
- Singleton ProjectIndex
- Relative path normalization
- Folder-first sorting
- Centralized Explorer expansion state
- Provider-based AI architecture planned for Phase 9

---

# Current Focus

Phase 9 – LLM Integration Layer

Objectives:

- Design provider interface.
- Build provider factory.
- Integrate OpenAI.
- Support Ollama.
- Support LM Studio.
- Support OpenRouter.
- Build prompt builder.
- Create chat orchestration service.

---

# Notes for AI

When continuing development:

- Preserve the workspace architecture.
- Never duplicate shared models between applications.
- Import shared types only from `@personal-ai/shared`.
- Use `import type` for interfaces and type aliases.
- Keep backend services modular.
- Maintain Clean Architecture.
- Design the LLM layer using interchangeable providers.
- Prepare the chat service for future streaming responses.