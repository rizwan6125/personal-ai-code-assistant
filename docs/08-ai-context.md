# AI Context

## Project

**Personal AI Code Assistant**

---

# Project Vision

Build a modular, AI-powered desktop development environment that understands entire software projects instead of individual files.

The long-term vision is to create a personalised AI IDE that combines intelligent repository understanding, modern developer tools, and local/cloud LLM support in a single application.

Unlike traditional chat interfaces, the assistant should analyse project structure, retrieve relevant context automatically, and provide repository-aware AI assistance.

---

# Current Development Phase

**Phase 13 – Advanced IDE Features**

---

# Overall Progress

## Backend

- ✅ Project Scanner
- ✅ File Indexing
- ✅ Search Engine
- ✅ Retrieval Pipeline
- ✅ Context Builder
- ✅ Prompt Builder
- ✅ Chat Service
- ✅ Context Service
- ✅ LLM Provider Abstraction
- ✅ Provider Factory
- ✅ Ollama Integration
- ✅ OpenAI-ready Architecture
- ✅ Assistant API
- ✅ Integration Testing

---

## Frontend

- ✅ IDE Layout
- ✅ Explorer
- ✅ Monaco Editor
- ✅ Multi-tab Editing
- ✅ Breadcrumb Navigation
- ✅ File Icons
- ✅ Search Panel
- ✅ Theme System
- ✅ AI Editing Panel
- ✅ Confirm Dialog
- ✅ Status Bar
- ✅ Command Palette (Initial Version)
- ✅ Modular Component Architecture
- ✅ Custom React Hooks Architecture

---

# Technology Stack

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
- Shared TypeScript package (`packages/shared`)
- tsup

## AI

### Current

- Retrieval-Augmented Generation (RAG)
- Keyword Retrieval
- Semantic Retrieval foundation
- Prompt Builder
- Provider Factory
- Ollama

### Supported Architecture

Cloud

- OpenAI
- OpenRouter
- Claude
- Gemini

Local

- Ollama
- LM Studio
- DeepSeek
- Qwen
- Llama

---

# Current Architecture

```text
React + Tauri Desktop
          │
          ▼
   Component Layer
          │
          ▼
     Custom Hooks
          │
          ▼
     API Services
          │
          ▼
    Express Backend
          │
  Application Services
          │
 ┌────────┼───────────────┬───────────────┐
 ▼        ▼               ▼               ▼
Scanner Retrieval     Context        Chat Service
Service  Service      Service              │
 │        │               │                │
 ▼        ▼               ▼                ▼
FileIndex Context Builder Prompt Builder  LLM Client
 │                                        │
 └───────────────────────┬────────────────┘
                         ▼
              Ollama / OpenAI Provider
```

---

# Retrieval Pipeline

```text
Developer Question
        │
        ▼
Query Analyzer
        │
        ▼
Keyword Retrieval
        │
        ▼
Relevant Files
        │
        ▼
Context Builder
        │
        ▼
Repository Context
        │
        ▼
Prompt Builder
        │
        ▼
LLM Client
        │
        ▼
Ollama / OpenAI
        │
        ▼
AI Response
```

---

# Workspace Structure

```text
personal-ai-code-assistant/

├── apps/
│   └── desktop/
│
├── server/
│
├── packages/
│   └── shared/
│
└── docs/
```

All shared domain models are located inside:

```text
packages/shared
```

They are imported exclusively through:

```ts
import type { ... } from "@personal-ai/shared";
```

No duplicate shared models should exist in either the frontend or backend.

---

# Backend Capabilities

## Scanner

- Recursive directory traversal
- Ignore rules
- Cross-platform path handling
- Folder-first sorting

## Indexing

- File indexing
- Project statistics
- File lookup
- ProjectIndexStore

## Search

- Filename search
- Partial search
- Search API
- Search integration

## Retrieval

- Query Analyzer
- Keyword Retrieval
- Semantic Retrieval foundation
- Context Builder
- Context budgeting
- Repository-aware RAG

## AI

- Prompt Builder
- Context Service
- Chat Service
- Assistant API
- LLM Provider abstraction
- Provider Factory
- Ollama provider
- OpenAI-ready provider

---

# Frontend Capabilities

## Workspace

- Explorer
- Monaco Editor
- Multi-tab editing
- Breadcrumb navigation
- File icons
- Search panel
- Theme support
- Status bar

## AI

- AI editing panel
- AI request workflow
- Preview support

## Architecture

### Components

- AppHeader
- AppToolbar
- SearchPanel
- IDELayout
- StatusBar
- ConfirmDialog
- CommandPalette

### Hooks

- useWorkspace
- useEditor
- useSearch
- useFileActions
- useGlobalShortcuts
- useCommandPalette
- useAppCommands
- useEdit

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
- RetrievalResult
- RetrievalStatistics

---

# Current API Endpoints

```text
GET  /health

POST /scan
POST /index
POST /search
POST /file
POST /retrieval
POST /assistant
```

---

# Current Focus

The project has completed its core backend architecture and frontend refactoring.

Development is now focused on improving the IDE experience.

Current priorities:

1. Command Palette 2.0
2. Quick Open (Ctrl + P)
3. AI Conversation History
4. Git Integration
5. Integrated Terminal
6. Problems Panel

---

# Development Principles

Always follow:

- Clean Architecture
- SOLID principles
- Separation of Concerns
- Dependency Injection
- Provider Pattern
- Component Composition
- Custom React Hooks
- Strong TypeScript typing
- Shared domain models
- Incremental development
- Repository-aware AI
- Provider-independent architecture

---

# Long-Term Vision

The application is evolving into a complete AI-powered development environment capable of:

- Understanding complete software repositories
- Repository-aware AI conversations
- AI code review
- AI-assisted refactoring
- AI code generation
- AI-powered documentation
- AI test generation
- Intelligent project navigation
- Git integration
- Workspace memory
- Local and cloud AI model support
- Plugin architecture
- Semantic repository understanding
- Future multi-agent workflows

The architecture is intentionally modular so future capabilities can be added without major structural changes.