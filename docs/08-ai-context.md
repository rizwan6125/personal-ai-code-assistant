# AI Context

## Project

Personal AI Code Assistant

---

# Project Goal

Build a modular, repository-aware desktop AI-powered code assistant capable of understanding an entire software project before interacting with a Large Language Model (LLM).

The application scans, indexes, searches, analyzes, retrieves, and generates repository-aware context so that AI responses are based on the complete project rather than isolated files.

The architecture is intentionally modular, allowing multiple AI providers (OpenAI, Ollama, LM Studio, OpenRouter, Claude, Gemini, etc.) to be integrated without modifying the rest of the application.

---

# Current Progress

Current Phase

**Phase 10 – AI Chat & LLM Integration**

Overall Progress

- ✅ Phase 1 – Project Setup
- ✅ Phase 2 – Backend Foundation
- ✅ Phase 3 – Recursive Scanner
- ✅ Phase 4 – Explorer & File Viewer
- ✅ Phase 5 – File Indexing
- ✅ Phase 6 – Search Engine
- ✅ Phase 7 – AI Context Builder
- ✅ Phase 8 – Shared Workspace Architecture
- ✅ Phase 9 – Intelligent Retrieval & AI Foundation
- 🟡 Phase 10 – AI Chat & LLM Integration
- ⬜ Phase 11 – Semantic Intelligence
- ⬜ Phase 12 – AI Agent Features
- ⬜ Phase 13 – Desktop Experience
- ⬜ Phase 14 – Production Ready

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

## Current AI Foundation

- Retrieval-Augmented Generation (RAG)
- Query Analyzer
- Context Builder
- Repository-aware Retrieval
- Embedding abstraction
- Prompt engineering foundation

## Planned AI Providers

Cloud

- OpenAI
- OpenRouter
- Claude
- Gemini

Local

- Ollama
- LM Studio
- DeepSeek Coder
- Qwen Coder
- Llama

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
 ┌────────┬──────────────┬──────────────┬──────────────┐
 ▼        ▼              ▼              ▼
Scanner  Search     Retrieval      Chat Service
 │        │              │              │
 ▼        ▼              ▼              ▼
FileIndex        Context Builder  Prompt Builder
 │                               │
 ▼                               ▼
Project Store               LLM Provider
 │                               │
 └───────────────┬───────────────┘
                 ▼
          Local / Cloud AI
```

---

# Retrieval Pipeline

```text
Developer Question

↓

Query Analyzer

↓

Keyword Extraction

↓

Keyword Retriever

↓

Relevant Files

↓

Context Builder

↓

Repository Context

↓

Prompt Builder

↓

LLM Provider

↓

AI Response
```

---

# Workspace Architecture

```text
personal-ai-code-assistant/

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

## File Index

Completed

- Absolute path index
- File name index
- Extension index
- Project statistics
- FileIndex architecture
- ProjectIndexStore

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

## Intelligent Retrieval

Completed

- Query Analyzer
- Project Vocabulary
- Keyword Retriever
- Context Builder
- Retrieval Service
- Retrieval Result
- Retrieval Statistics
- Context budgeting
- Repository-aware retrieval pipeline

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

Includes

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
- RetrievalResult
- RetrievalStatistics

---

# API Endpoints

```text
GET  /health
POST /scan
POST /index
POST /search
POST /file
POST /retrieval
```

Future

```text
POST /chat
POST /semantic-search
POST /embeddings
GET  /providers
```

---

# Coding Standards

Always follow

- Clean Architecture
- SOLID principles
- Separation of Concerns
- Modular services
- Shared domain models
- Strong TypeScript typing
- Incremental development
- Repository-aware architecture
- Provider-independent AI integration

---

# Current Focus

Phase 10 – AI Chat & LLM Integration

Objectives

- Create `LLMProvider` interface.
- Build `LLMProviderFactory`.
- Implement OpenAI provider.
- Implement Ollama provider.
- Implement LM Studio provider.
- Implement OpenRouter provider.
- Build Prompt Builder.
- Build Chat Service.
- Connect Retrieval Service to LLM providers.
- Build desktop AI Chat interface.
- Support streaming AI responses.

---

# Development Guidelines

When continuing development

1. Preserve the workspace architecture.
2. Never duplicate shared models.
3. Import shared types only from `@personal-ai/shared`.
4. Use `import type` where appropriate.
5. Keep frontend responsible only for UI.
6. Keep backend responsible for business logic.
7. Keep Retrieval independent from LLM providers.
8. Design every AI provider through the common `LLMProvider` interface.
9. Keep Prompt Builder independent from Chat Service.
10. Design the architecture for future streaming support.
11. Keep implementations incremental, modular, and well-tested.

---

# Long-Term Vision

The application will evolve into a repository-aware AI Software Engineering Platform capable of:

- Understanding complete software repositories.
- Answering repository-aware questions.
- Explaining project architecture.
- Generating code.
- Editing source files safely.
- Suggesting refactors.
- Generating documentation.
- Creating unit tests.
- Supporting multiple AI providers.
- Running with local or cloud-hosted AI models.
- Providing semantic repository understanding.
- Supporting future multi-agent AI workflows.