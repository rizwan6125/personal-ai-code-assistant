# Session Context

Last Updated

2026-07-20

---

# Project

Personal AI Code Assistant

---

# Current Phase

Phase 10 – AI Chat & LLM Integration

---

# Current Status

## Backend

### Completed

- Express backend
- Health API
- Recursive directory scanner
- Ignore rules
- File indexing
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
- Query Analyzer
- Project Vocabulary
- Keyword Retriever
- Context Builder
- Retrieval Service
- Retrieval Result
- Retrieval Statistics
- Context budgeting
- Repository-aware retrieval pipeline
- FileIndex architecture
- ProjectIndexStore
- Multi-provider LLM architecture foundation

### Current APIs

```
GET  /health

POST /scan

POST /index

POST /search

POST /file

POST /retrieval
```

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

```
Desktop (React + Tauri)
            │
            ▼
      API Service Layer
            │
            ▼
      Express Backend
            │
 ┌──────────┼──────────────────────┐
 ▼          ▼                      ▼
Scanner   Retrieval           Chat Service
Service    Service                 │
 │           │                     │
 ▼           ▼                     ▼
FileIndex Context Builder    Prompt Builder
 │           │                     │
 ▼           ▼                     ▼
Search   Retrieval Result     LLM Provider
 │                                 │
 └───────────────┬─────────────────┘
                 ▼
          Local / Cloud AI
```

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
    │   ├── health.ts
    │   ├── scan.ts
    │   ├── index.ts
    │   ├── search.ts
    │   ├── file.ts
    │   ├── retrieval.ts
    │   └── chat.ts (Phase 10)
    │
    ├── services/
    │   ├── scanner/
    │   ├── indexing/
    │   ├── search/
    │   ├── retrieval/
    │   ├── context/
    │   ├── embeddings/
    │   ├── llm/
    │   └── chat/
    │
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
- File indexing
- Search engine
- File reader
- AI Context Builder
- File chunking
- Project context generation
- Embedding interfaces
- Dummy embedding provider
- Vector index
- Semantic search foundation
- Query Analyzer
- Project Vocabulary
- Keyword Retriever
- Context Builder
- Retrieval Service
- Repository-aware Retrieval-Augmented Generation (RAG)
- Retrieval statistics
- Context budgeting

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
- SOLID principles
- FileIndex architecture
- ProjectIndexStore singleton
- Relative path normalization
- Folder-first sorting
- Centralized Explorer expansion state
- Repository-aware retrieval pipeline
- Provider-based AI architecture
- LLM abstraction layer

---

# Current Focus

Phase 10 – AI Chat & LLM Integration

Objectives:

- Design `LLMProvider` interface.
- Build provider factory.
- Implement OpenAI provider.
- Implement Ollama provider.
- Implement LM Studio provider.
- Implement OpenRouter provider.
- Build Prompt Builder.
- Build Chat Service.
- Connect Retrieval Service to LLM providers.
- Develop desktop AI Chat interface.
- Support streaming AI responses.

---

# Notes for AI

When continuing development:

- Preserve the workspace architecture.
- Never duplicate shared models between applications.
- Import shared types only from `@personal-ai/shared`.
- Use `import type` for interfaces and type aliases.
- Keep backend services modular.
- Maintain Clean Architecture and SOLID principles.
- Keep retrieval independent from AI providers.
- Build all providers through the common `LLMProvider` interface.
- Keep Prompt Builder separate from Chat Service.
- Design the architecture to support OpenAI, Ollama, LM Studio, OpenRouter, Claude, and Gemini.
- Prepare all chat responses for future streaming support.
- Ensure new providers can be added without modifying existing business logic.