# Session Context

**Last Updated**

2026-07-29

---

# Project

**Personal AI Code Assistant**

A desktop AI-powered development environment built with React, Tauri, and Express, designed to understand entire software projects through intelligent retrieval and LLM integration.

---

# Current Phase

**Phase 13 – Advanced IDE Features**

---

# Current Status

## Backend

### Completed

- Express backend
- Dependency Injection architecture
- Modular service architecture
- Recursive project scanner
- Ignore rules
- File indexing
- Project statistics
- Search service
- File reader service
- Retrieval Service
- Context Builder
- Query Analyzer
- Project Vocabulary
- Keyword Retriever
- Semantic retrieval foundation
- Prompt Builder
- Context Service
- Chat Service
- LLM Provider abstraction
- Provider Factory
- Ollama integration
- OpenAI-ready provider architecture
- Assistant API
- Integration testing

### Current APIs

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

## Frontend

### Completed

### Workspace

- React + Vite
- Tauri desktop application
- IDE Layout
- Explorer
- Monaco Editor
- Multi-tab editing
- Breadcrumb navigation
- File icons
- Search panel
- Theme system
- Status bar
- Confirm dialog
- AI editing panel

### Architecture

- AppHeader
- AppToolbar
- SearchPanel
- StatusBar
- CommandPalette
- CommandItem
- Theme Context
- AI Command Context
- Modular application layout

### Custom Hooks

- useWorkspace
- useEditor
- useSearch
- useFileActions
- useGlobalShortcuts
- useCommandPalette
- useAppCommands
- useEdit

---

# Current Architecture

```text
Desktop (React + Tauri)
            │
            ▼
     Component Layer
            │
            ▼
      Custom Hooks
            │
            ▼
      API Service Layer
            │
            ▼
      Express Backend
            │
     Application Services
            │
 ┌──────────┼──────────────────────┐
 ▼          ▼                      ▼
Scanner  Retrieval            Chat Service
Service    Service                  │
 │           │                      │
 ▼           ▼                      ▼
FileIndex Context Builder    Prompt Builder
 │           │                      │
 ▼           ▼                      ▼
Search   Retrieval Result      LLM Client
                                   │
                     ┌─────────────┴─────────────┐
                     ▼                           ▼
              Ollama Provider          OpenAI Provider
```

---

# Completed Features

## Backend

- Recursive project scanner
- File indexing
- Search engine
- File reader
- Repository-aware Retrieval-Augmented Generation (RAG)
- Retrieval diagnostics
- Context budgeting
- Dependency Injection
- Prompt Builder
- Chat Service
- Context Service
- LLM Provider abstraction
- Provider Factory
- Ollama integration
- Assistant API
- Integration tests

---

## Frontend

### IDE

- Explorer
- Monaco editor
- Multi-tab support
- Breadcrumb navigation
- Search panel
- Status bar
- Theme system
- Confirm dialog

### AI

- AI editing panel
- AI request workflow
- Preview support

### Architecture

- Modular App components
- Reusable custom hooks
- Command system
- Global keyboard shortcuts
- Component-based architecture

---

# Current Architecture Decisions

## Backend

- Dependency Injection
- Layered service architecture
- Provider Factory
- LLM abstraction
- Retrieval independent from AI providers
- Prompt Builder separated from Chat Service
- Shared domain models
- npm Workspace monorepo

## Frontend

- Component-based architecture
- Business logic extracted into hooks
- Global Theme Context
- Command-based IDE actions
- Reusable layout components
- Shared API layer

---

# Current Focus

**Phase 13 – Advanced IDE Features**

Immediate priorities:

1. Command Palette 2.0
2. Quick Open (Ctrl + P)
3. AI conversation history
4. Git integration
5. Integrated terminal
6. Problems panel

---

# Next Immediate Task

## Command Palette 2.0

Planned improvements:

- Keyboard navigation
- Enter to execute
- Escape handling
- Fuzzy search
- Recent commands
- Command categories
- Better filtering

This feature will become the foundation for future IDE workflows such as Quick Open, Git commands, workspace actions, and AI commands.

---

# Notes for AI

When continuing development:

- Preserve the modular architecture.
- Keep `App.tsx` focused on composition only.
- Place business logic inside reusable custom hooks.
- Never duplicate shared models between applications.
- Import shared types exclusively from `@personal-ai/shared`.
- Continue using `import type` where appropriate.
- Keep backend services loosely coupled using Dependency Injection.
- Keep Retrieval, Prompt Builder, and LLM Provider responsibilities separate.
- Continue supporting provider abstraction for Ollama and OpenAI, with future expansion to additional providers.
- Prioritise feature development over architectural refactoring unless a structural issue requires it.