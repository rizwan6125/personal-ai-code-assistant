# AI Context

## Project

**Personal AI Code Assistant**

---

# Vision

Build a professional AI-powered desktop IDE that understands complete software repositories instead of individual files.

The application combines:

- Modern IDE features
- Repository-aware Retrieval (RAG)
- TypeScript language intelligence
- Local & Cloud LLM support
- AI-assisted software development

The long-term objective is to become a developer-controlled AI IDE comparable to Cursor, Windsurf, and VS Code while remaining modular and extensible.

---

# Current Version

**Version 1**

Development Progress: **~80% Complete**

Architecture is considered stable.

Future work should prioritize features instead of major architectural refactoring.

---

# Current Development Phase

**Phase 11 – Workspace Intelligence**

Current objective:

Complete reliable live workspace synchronization before implementing the remaining Version 1 IDE features.

---

# Technology Stack

## Frontend

- React
- TypeScript
- Vite
- Monaco Editor

## Desktop

- Tauri

## Backend

- Node.js
- Express
- TypeScript

## Workspace

- npm Workspaces
- packages/shared
- tsup

## AI

Current

- Repository-aware Retrieval (RAG)
- Keyword Retrieval
- Semantic Retrieval foundation
- Prompt Builder
- Context Builder
- Provider Factory
- Ollama

Supported Architecture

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

 React Components

        │

        ▼

 Custom Hooks

        │

        ▼

 Shared Services

        │

        ▼

 REST API

        │

        ▼

 Express Backend

        │

 ┌──────────────┬──────────────────┬───────────────────┐

 ▼              ▼                  ▼

Scanner      Retrieval        AI Services

 │              │                  │

 ▼              ▼                  ▼

File Index  Context Builder   Prompt Builder

 │              │                  │

 ▼              ▼                  ▼

TypeScript  Repository      Provider Factory

Program      Summary             │

 │                               │

 ▼                               ▼

Language Service       Ollama / OpenAI
```

---

# AI Pipeline

```text
Developer Question

↓

Query Analyzer

↓

Keyword Retrieval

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

# Backend Capabilities

Completed

- Recursive project scanner
- Ignore rules
- File indexing
- Project statistics
- Search engine
- Repository-aware Retrieval
- Query Analyzer
- Context Builder
- Prompt Builder
- Chat Service
- Context Service
- Assistant API
- Dependency Injection
- Provider abstraction
- Provider Factory
- Ollama integration
- OpenAI-ready architecture
- Import Graph
- Symbol Graph
- Language Service
- Repository Summary
- Embedding architecture
- Integration tests

---

# Frontend Capabilities

## IDE

Completed

- Explorer
- Monaco Editor
- Multi-tab Editor
- Breadcrumb Navigation
- File Icons
- Theme System
- Search Panel
- Status Bar
- Bottom Panel
- Problems Panel
- Diagnostics
- Quick Open
- Command Palette
- Confirm Dialog

---

## Navigation

Completed

- Go To Definition
- Monaco navigation
- Editor navigation
- Diagnostic navigation
- File navigation

---

## AI

Completed

- AI editing panel
- AI preview workflow
- AI request pipeline
- Repository-aware context generation

---

## Workspace

Completed

- WorkspaceManager
- WorkspaceTreeService
- Project restoration
- Workspace persistence
- Live editor synchronization

Currently in progress

- Incremental Explorer synchronization
- File create events
- File delete events
- File rename events
- Workspace event optimization

---

# Workspace Synchronization Pipeline

```text
Filesystem

↓

Chokidar

↓

FileWatcherService

↓

EventHub (SSE)

↓

FileSyncService

↓

React Hooks

↓

WorkspaceTreeService

↓

Explorer
```

---

# Shared Models

All shared models are stored in:

```text
packages/shared
```

Imported exclusively through:

```ts
import type { ... } from "@personal-ai/shared";
```

Duplicate shared models should never exist.

---

# Current APIs

```text
GET /health

POST /scan
POST /index
POST /search
POST /file
POST /retrieval
POST /assistant
```

---

# Current Focus

Finish Workspace Intelligence.

Remaining work

- Reliable Explorer synchronization
- Delete synchronization
- Rename synchronization
- Move synchronization
- Faster event processing

After completion continue with

- AI Conversation History
- Git Integration
- Integrated Terminal
- Workspace Settings

---

# Development Principles

Always follow

- Clean Architecture
- SOLID
- Separation of Concerns
- Dependency Injection
- Repository-aware RAG
- Provider Pattern
- Component Composition
- Custom React Hooks
- Shared Services
- Shared Domain Models
- Strong TypeScript typing
- Incremental Development
- Performance-first design

---

# Stable Architecture

The following should be considered stable and should not be redesigned unless absolutely necessary.

Backend

- Dependency Injection
- Retrieval Pipeline
- Prompt Builder
- Provider Factory
- LLM abstraction
- Shared models

Frontend

- Workspace architecture
- Hook architecture
- Monaco integration
- Navigation system
- Theme system
- Component composition
- WorkspaceTreeService
- WorkspaceManager

Future development should focus on adding features rather than restructuring existing systems.

---

# Long-Term Vision

Version 1

- Professional AI desktop IDE
- Repository-aware AI
- Local AI support
- Modern IDE experience

Version 2

- AI Code Review
- AI Refactoring
- AI Documentation
- AI Test Generation
- Workspace Memory
- Git Intelligence
- Plugin Architecture
- Tree-sitter
- SQLite
- Multi-Agent workflows
- Semantic repository understanding

The architecture is intentionally modular so future capabilities can be added with minimal structural changes.