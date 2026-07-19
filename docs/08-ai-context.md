# AI Context

## Project

Personal AI Code Assistant

---

# Project Goal

Build a modular desktop AI-powered code assistant capable of understanding an entire software project before interacting with a Large Language Model (LLM).

The assistant should scan, index, search, analyze, and generate repository-aware context so that AI responses are based on the complete project rather than isolated files.

The architecture is intentionally modular to support multiple AI providers (OpenAI, Ollama, LM Studio, OpenRouter, etc.) without changing the rest of the application.

---

# Current Progress

Current Phase

**Phase 9 – LLM Integration Layer**

Overall Progress

- ✅ Phase 1 – Project Setup
- ✅ Phase 2 – Backend Foundation
- ✅ Phase 3 – Recursive Scanner
- ✅ Phase 4 – Explorer & File Viewer
- ✅ Phase 5 – Project Indexing
- ✅ Phase 6 – Search Engine
- ✅ Phase 7 – AI Context Builder
- ✅ Phase 8 – Shared Workspace Architecture
- 🟡 Phase 9 – LLM Integration
- ⬜ Phase 10 – AI Assistant Interface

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

## Workspace

- npm Workspaces
- Shared TypeScript package (`packages/shared`)
- tsup

## Planned

- OpenAI
- Ollama
- LM Studio
- OpenRouter
- Streaming responses

---

# Current Architecture

```text
React + Tauri Desktop
          │
          ▼
     API Services
          │
          ▼
   Express Backend
          │
 ┌────────┼────────────┬───────────────┬──────────────┐
 ▼        ▼            ▼               ▼
Scanner  Search   AI Context Builder  File Reader
 │        │            │               │
 ▼        ▼            ▼               ▼
Project  Index    Chunk Generator   Local Files
 │                     │
 ▼                     ▼
Semantic Search   Embedding Provider
```

---

# Workspace Architecture

```text
personal-ai-code-assistant/
│
├── apps/
│   └── desktop/
│
├── server/
│
├── packages/
│   └── shared/
│       ├── src/
│       ├── dist/
│       └── package.json
│
└── docs/
```

Shared models are imported exclusively from:

```ts
@personal-ai/shared
```

No duplicate type definitions exist in the server or desktop applications.

---

# Backend Features

## Scanner

Completed

- Recursive directory traversal
- Ignore rules
- Folder-first sorting
- Cross-platform relative paths

---

## Project Index

Completed

- Absolute path index
- File name index
- Extension index
- Project statistics

---

## Search Engine

Completed

- Filename search
- Partial filename search
- Search API
- Explorer synchronization

---

## AI Context Builder

Completed

- File reading
- File chunking
- Project context generation
- Metadata extraction
- Embedding abstraction
- Dummy embedding provider
- Vector index
- Semantic search foundation

---

# Frontend Features

Completed

- IDE Layout
- Recursive Explorer
- File Viewer
- Search Bar
- Search Results
- Search → Explorer integration
- Auto-expand selected path
- Auto-scroll selected file

---

# Shared Data Models

Located in:

```text
packages/shared
```

Includes:

- FileNode
- FileType
- IndexedFile
- ProjectStats
- SearchResult
- SearchMatch
- AIContext
- ContextFile
- CodeChunk
- Embedding
- EmbeddingChunk

---

# API Endpoints

```text
GET  /health
POST /scan
POST /index
POST /search
POST /file
```

---

# Coding Standards

Always follow:

- Clean Architecture
- SOLID principles
- Separation of Concerns
- Modular services
- Shared domain models
- Strong TypeScript typing
- Incremental development

---

# Current Focus

Phase 9 – LLM Integration Layer

Objectives

- Create provider interface.
- Build provider factory.
- Support multiple AI providers.
- Build prompt builder.
- Implement chat orchestration.
- Prepare streaming responses.

---

# Development Guidelines

When continuing development

1. Preserve the workspace architecture.
2. Never duplicate shared models.
3. Import shared types only from `@personal-ai/shared`.
4. Use `import type` where appropriate.
5. Keep frontend responsible only for UI.
6. Keep backend responsible for business logic.
7. Design all AI providers behind a common interface.
8. Keep changes incremental and well-tested.

---

# Long-Term Vision

The application will evolve into a repository-aware AI development environment capable of:

- Understanding entire software projects.
- Answering repository-aware questions.
- Explaining code.
- Generating new code.
- Suggesting refactors.
- Generating documentation.
- Supporting multiple AI providers.
- Running with either local or cloud-hosted models.