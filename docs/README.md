# Personal AI Code Assistant

> A desktop AI-powered code assistant that understands an entire software project instead of relying on manually copied code snippets.

---

# 📖 Overview

As software projects grow, providing enough context to AI assistants becomes increasingly difficult. Copying files into ChatGPT is slow, error-prone, and loses the broader understanding of the project.

**Personal AI Code Assistant** solves this by scanning, indexing, searching, understanding, and preparing AI-ready context from a local software project before interacting with a Large Language Model (LLM).

Rather than being another code editor with AI, this project focuses on building a modular, extensible AI development environment capable of supporting multiple AI providers while maintaining complete awareness of the entire codebase.

---

# ✨ Features

## Current Features

- 📁 Recursive project scanner
- 📂 VS Code–style file explorer
- 📄 File viewer
- 🔍 Project indexing
- 🔎 Fast filename search
- 📊 Project statistics
- 🧠 AI Context Builder
- ✂️ File chunking
- 📦 Embedding abstraction
- 🔎 Semantic search foundation
- 📦 Shared workspace package
- 🖥 Desktop application (Tauri)
- ⚡ Express backend API
- 🎯 Clean Architecture

## Planned Features

- 🤖 Multi-provider LLM integration
- 💬 Repository-aware AI Chat
- 🌊 Streaming AI responses
- 🧩 Tree-sitter parsing
- 📦 Dependency graph
- 📝 Code explanation
- 🛠 Code generation
- 📚 Conversation memory
- 🔄 Session continuation

---

# 🎯 Goals

The application should be able to:

- Scan an entire project
- Display project structure
- Open and read files
- Index project metadata
- Search project files
- Build AI-ready project context
- Perform semantic code search
- Answer questions about the project
- Continue previous development sessions
- Work completely on the local machine

---

# ❌ Non Goals (Version 1)

Version 1 intentionally excludes:

- AI autocomplete
- Automatic file editing
- Git automation
- Multi-agent workflows
- AI refactoring
- Cloud-based project storage

The initial focus is on building a solid foundation.

---

# 🛠 Technology Stack

## Frontend

- React
- TypeScript
- Vite

## Desktop

- Tauri

## Backend

- Node.js
- Express
- TypeScript

## Workspace

- npm Workspaces
- Shared TypeScript package
- tsup

## Future Technologies

- Tree-sitter
- SQLite
- OpenAI API
- Ollama
- LM Studio
- OpenRouter
- Vector Database (if required)

---

# 🏗 Architecture

```
                React + Tauri Desktop
                        │
                        ▼
                 API Service Layer
                        │
                        ▼
                 Express Backend
                        │
      ┌──────────┬────────────┬────────────────────┬────────────┐
      ▼          ▼            ▼                    ▼
   Scanner    Search    AI Context Builder    File Reader
      │          │             │                   │
      ▼          ▼             ▼                   ▼
 Project Index        Chunk Generator      Local File System
                           │
                           ▼
                  Embedding Provider
                           │
                           ▼
                    Semantic Search
```

### Frontend Responsibilities

- Explorer
- File Viewer
- Search UI
- IDE Layout
- User interactions

### Backend Responsibilities

- File system access
- Recursive scanning
- Project indexing
- Search
- File reading
- AI Context generation
- Embedding services
- Future LLM services

Business logic remains entirely inside the backend.

---

# 📂 Project Structure

```
personal-ai-code-assistant/

├── apps/
│   └── desktop/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Explorer/
│       │   │   ├── FileViewer/
│       │   │   ├── IDELayout/
│       │   │   ├── SearchBar/
│       │   │   └── SearchResults/
│       │   │
│       │   ├── layouts/
│       │   ├── services/
│       │   ├── types/
│       │   └── App.tsx
│       │
│       └── src-tauri/
│
├── server/
│   └── src/
│       ├── routes/
│       │   ├── health.ts
│       │   ├── scan.ts
│       │   ├── file.ts
│       │   ├── index.ts
│       │   └── search.ts
│       │
│       ├── services/
│       │   ├── scanner/
│       │   ├── indexing/
│       │   ├── search/
│       │   ├── context/
│       │   ├── embeddings/
│       │   └── file/
│       │
│       └── index.ts
│
├── packages/
│   └── shared/
│       ├── src/
│       │   ├── index.ts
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
│       ├── package.json
│       ├── tsconfig.json
│       └── tsup.config.ts
│
├── docs/
├── package.json
├── package-lock.json
└── README.md
```

---

# 📚 Documentation

Project documentation is located in:

```
docs/
```

| File | Purpose |
|------|----------|
| 00-project-tree.md | Project folder structure |
| 01-project-context.md | Vision and goals |
| 02-architecture.md | Architecture documentation |
| 03-development-log.md | Development history |
| 04-next-milestone.md | Current milestone |
| 05-decisions.md | Architecture decisions |
| 06-roadmap.md | Overall roadmap |
| 07-session-context.md | Current development context |
| 08-ai-context.md | AI continuation context |

---

# 🚀 Current Development Status

## Current Phase

**Phase 9 – LLM Integration Layer**

### Completed

- ✅ Project setup
- ✅ React + Vite
- ✅ Tauri Desktop
- ✅ Express backend
- ✅ Health API
- ✅ Recursive scanner
- ✅ Ignore rules
- ✅ Scan API
- ✅ Explorer
- ✅ File Viewer
- ✅ Project Index
- ✅ Project Statistics
- ✅ File Reader API
- ✅ Search API
- ✅ Search UI
- ✅ AI Context Builder
- ✅ File chunking
- ✅ Embedding abstraction
- ✅ Dummy Embedding Provider
- ✅ Vector Index
- ✅ Semantic Search foundation
- ✅ npm Workspace migration
- ✅ Shared package architecture
- ✅ Shared type library
- ✅ Monorepo refactoring

### In Progress

- 🟡 Provider-based LLM integration
- 🟡 Prompt Builder
- 🟡 Chat orchestration service
- 🟡 AI provider abstraction

---
# 🗺 Development Roadmap

## ✅ Phase 1

- Project setup
- Architecture
- React
- Tauri
- Express backend

---

## ✅ Phase 2

- Recursive scanner
- Ignore rules
- Scan API

---

## ✅ Phase 3

- Project Explorer
- Recursive tree rendering

---

## ✅ Phase 4

- File Viewer
- IDE Layout

---

## ✅ Phase 5

- Project Indexing
- Project Statistics

---

## ✅ Phase 6

Search Engine

- Filename search
- Partial filename search
- Search UI
- Explorer synchronization
- Auto-expand selected file
- Auto-scroll selected file

---

## ✅ Phase 7

AI Context Builder

- Read project files
- Chunk source code
- Project context generation
- Metadata extraction
- AI context models

---

## ✅ Phase 8

Shared Workspace Architecture

- npm Workspaces
- Shared type library
- Shared package (`@personal-ai/shared`)
- tsup build
- Shared domain models
- Type-safe imports
- Monorepo architecture

---

## 🟡 Phase 9

LLM Integration

- Provider interface
- Provider factory
- OpenAI provider
- Ollama provider
- LM Studio provider
- OpenRouter provider
- Prompt Builder
- Chat orchestration
- Streaming foundation

---

## ⬜ Phase 10

AI Assistant

- Repository-aware AI Chat
- Code explanation
- Code generation
- Refactoring suggestions
- Documentation generation
- Conversation memory

---

# 📡 API Reference

## Health Check

```
GET /health
```

---

## Scan Project

```
POST /scan
```

Request

```json
{
  "path": "D:\\Projects\\Todo-App"
}
```

---

## Read File

```
POST /file
```

Request

```json
{
  "path": "D:\\Projects\\Todo-App\\src\\App.tsx"
}
```

---

## Index Project

```
POST /index
```

Request

```json
{
  "path": "D:\\Projects\\Todo-App"
}
```

---

## Search

```
POST /search
```

Request

```json
{
  "query": "App"
}
```

---

# 🔮 Upcoming APIs

The following APIs are planned during Phase 9 and Phase 10.

## AI Chat

```
POST /chat
```

Example Request

```json
{
  "question": "Where is authentication implemented?"
}
```

---

## Generate AI Context

```
POST /context
```

Example Request

```json
{
  "projectPath": "D:\\Projects\\Todo-App"
}
```

---

## Semantic Search

```
POST /semantic-search
```

Example Request

```json
{
  "query": "How is authentication implemented?"
}
```

---

# 🧹 Coding Principles

This project follows:

- Clean Architecture
- Separation of Concerns
- Single Responsibility Principle
- Modular Services
- Reusable Components
- Strong TypeScript typing
- Shared Workspace Architecture
- Incremental development

The backend contains business logic.

The frontend remains focused on presentation.

Shared domain models are maintained inside the `packages/shared` workspace and reused by both the backend and desktop application.

---

# 🎓 Learning Objectives

This project is also a learning journey covering:

- React
- TypeScript
- Node.js
- Express
- Tauri
- File System APIs
- Recursive algorithms
- Project indexing
- Search architecture
- AI Context Engineering
- npm Workspaces
- Shared Package Architecture
- tsup
- Embedding Pipelines
- Semantic Search
- Vector Indexes
- Retrieval-Augmented Generation (RAG)
- Prompt Engineering
- LLM Provider Architecture
- OpenAI Integration
- Ollama
- Local AI applications

---

# 🤝 Development Workflow

Each feature follows the same workflow:

1. Understand the problem
2. Design the architecture
3. Plan the data flow
4. Implement incrementally
5. Test thoroughly
6. Review the implementation
7. Refactor where necessary
8. Update documentation
9. Commit the completed milestone

---

# 🚀 Future Vision

The long-term vision is to build a modular, repository-aware AI development assistant capable of:

- Understanding entire software projects
- Maintaining project memory
- Building AI-ready context automatically
- Performing semantic code search
- Supporting multiple AI providers
- Running entirely on the local machine
- Explaining project architecture
- Generating new code
- Suggesting refactoring opportunities
- Creating documentation
- Continuing previous development sessions
- Assisting developers throughout the entire software development lifecycle

Rather than becoming another AI code editor, the goal is to build a reusable AI platform capable of understanding any software project through a clean, extensible architecture.

---

# 📌 Current Version

```
v0.4.0-alpha
```

---

# 📄 License

This project is currently intended for learning and personal development.

Future versions may be released as open source.

---

# 👨‍💻 Author

**Jack**

Building a modular Personal AI Code Assistant that understands complete software projects through scanning, indexing, semantic search, AI context generation, and future multi-provider LLM integration.