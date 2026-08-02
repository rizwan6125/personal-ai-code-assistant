# Session Context

**Last Updated**

2026-08-01

---

# Project

**Personal AI Code Assistant**

A desktop AI-powered development environment built with React, Vite, Tauri, Monaco Editor, and Express. The application understands entire software projects through repository-aware retrieval (RAG), TypeScript language intelligence, and pluggable LLM providers.

---

# Current Version

**Version 1**

Development Status: **~80% Complete**

Architecture is considered stable.

Current work focuses on IDE functionality instead of major architectural changes.

---

# Current Phase

**Phase 11 – Workspace Intelligence**

---

# Overall Progress

## Backend

✅ Stable

Major backend architecture is complete.

Implemented:

- Recursive project scanner
- Ignore rules
- File indexing
- Project statistics
- Search service
- File reader
- Repository-aware Retrieval (RAG)
- Query Analyzer
- Project Vocabulary
- Keyword Retriever
- Context Builder
- Prompt Builder
- Chat Service
- Context Service
- Dependency Injection
- LLM Provider abstraction
- Provider Factory
- Ollama provider
- OpenAI-ready provider
- Assistant API
- TypeScript Program Builder
- Language Service Builder
- Import Graph Builder
- Symbol Graph Builder
- Repository Summary Builder
- Embedding architecture
- Integration testing

Current APIs

```text
GET  /health

POST /scan
POST /index
POST /search
POST /file
POST /retrieval
POST /assistant
```

Backend development is largely feature-complete for Version 1.

---

# Frontend

## IDE

Completed

- React + Vite
- Tauri Desktop
- Monaco Editor
- Explorer
- Multi-tab Editor
- Breadcrumb Navigation
- File Icons
- Theme System
- Search Panel
- Status Bar
- Confirm Dialog
- AI Panel
- Bottom Panel
- Problems Panel
- Diagnostics
- Quick Open
- Command Palette
- Global Shortcuts

---

## Editor Features

Completed

- Multi-tab editing
- Dirty state tracking
- Save workflow
- Reload workflow
- Monaco integration
- Diagnostics
- Go To Definition
- Editor navigation
- AI Preview editing

---

## Workspace

Completed

- WorkspaceManager
- WorkspaceTreeService
- Project persistence
- Workspace restoration
- Explorer rendering
- Search integration

Implemented (Work in Progress)

- Live file synchronization
- Incremental tree updates
- FileWatcher integration
- Workspace event pipeline

---

## Architecture

Application is now organized around reusable services and hooks.

Major Hooks

- useWorkspace
- useWorkspaceSync
- useLiveFileSync
- useEditor
- useEditorNavigation
- useSearch
- useFileActions
- useQuickOpen
- useDiagnostics
- useGlobalShortcuts
- useCommandPalette
- useAppCommands

Major Services

- WorkspaceManager
- WorkspaceTreeService
- FileSyncService
- NavigationService
- LanguageServiceManager

---

# Current Architecture

```text
Desktop (React + Tauri)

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

 ┌───────────────┬─────────────────┬─────────────────┐
 ▼               ▼                 ▼

Scanner      Retrieval        AI Services

 │               │                 │

 ▼               ▼                 ▼

File Index   Context Builder   Prompt Builder

 │               │                 │

 ▼               ▼                 ▼

TypeScript   Repository      LLM Provider

Program      Summary             │

 │                               │

 ▼                               ▼

Language Service         Ollama / OpenAI
```

---

# Workspace Synchronization Architecture

Current implementation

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

Current Status

- File watching implemented
- SSE communication implemented
- Live editor synchronization working
- Explorer synchronization partially working

Known Issue

Incremental Explorer updates occasionally fail because workspace events and project tree updates become temporarily out of sync.

Current workaround:

- Refresh tree when required.

Future goal:

- Fully incremental Explorer updates without rescanning.

---

# Current Focus

Phase 11 — Workspace Intelligence

Current work

- Incremental Explorer updates
- File creation synchronization
- File deletion synchronization
- File rename synchronization
- Workspace performance improvements

This is the final major infrastructure feature before returning to end-user IDE functionality.

---

# Current Architecture Decisions

Backend

- Dependency Injection
- Layered Architecture
- Repository-aware RAG
- Shared domain models
- Provider abstraction
- Prompt Builder separated from Chat Service
- Retrieval separated from LLM
- npm Workspace monorepo

Frontend

- Component composition
- Business logic in hooks
- Shared services
- WorkspaceTreeService as single source of truth
- WorkspaceManager for persistence
- Monaco Editor
- React Context for global state
- Command-based IDE actions

---

# What Should NOT Be Refactored

The following architecture is considered stable.

Do not redesign unless absolutely necessary.

- Dependency Injection
- Workspace architecture
- Hook architecture
- Shared models
- Provider abstraction
- Retrieval pipeline
- Prompt Builder
- Navigation system
- Monaco integration
- Theme architecture

Future work should prioritize feature development over architectural refactoring.

---

# Immediate Next Tasks

1. Finish incremental Explorer synchronization.
2. Implement reliable delete synchronization.
3. Implement rename synchronization.
4. Optimize workspace event latency.
5. Remove temporary refreshTree() dependency.

After completion, continue with:

- AI Conversation History
- Git Integration
- Integrated Terminal
- Workspace Settings

---

# Notes for AI

When continuing development:

- Preserve existing architecture.
- Avoid unnecessary refactoring.
- Prefer incremental improvements.
- Keep App.tsx focused on composition only.
- Keep business logic inside reusable hooks.
- Use WorkspaceTreeService as the single source of truth for Explorer state.
- Continue importing shared models exclusively from @personal-ai/shared.
- Continue using import type where appropriate.
- Maintain provider independence between Ollama and OpenAI.
- Preserve the layered backend architecture.
- Optimize performance before adding complexity.
- Favor feature completion over architectural redesign.