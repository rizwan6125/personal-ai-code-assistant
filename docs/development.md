# Developer Guide

This document describes the architecture, development workflow, coding standards, and engineering practices used throughout the Personal AI Code Assistant.

The goal is to keep the project modular, scalable, maintainable, and easy to extend without requiring major architectural rewrites.

---

# Project Philosophy

The application is designed around a repository-first approach.

> The IDE understands the repository before the AI generates a response.

Instead of sending an entire project to an LLM, the application:

1. Scans the workspace
2. Builds indexes
3. Creates repository metadata
4. Builds TypeScript intelligence
5. Retrieves only relevant files
6. Generates repository-aware context
7. Sends the minimum required context to the selected AI provider

This produces:

- Better responses
- Lower token usage
- Lower API costs
- Provider independence
- Faster AI interactions

---

# Engineering Principles

The project follows:

- Clean Architecture
- SOLID Principles
- Separation of Concerns
- Dependency Injection
- Provider Pattern
- Component Composition
- Strong TypeScript Typing
- Repository-first Design

---

# High-Level Architecture

```text
Desktop

↓

Workspace Layer

↓

REST API

↓

Application Services

↓

Repository Intelligence

↓

AI Pipeline

↓

LLM Provider
```

Each layer owns a single responsibility.

---

# Frontend Responsibilities

The frontend is responsible for:

- User Interface
- Workspace presentation
- Editor interactions
- Navigation
- Diagnostics
- File synchronization
- API communication

The frontend never:

- Scans projects
- Reads directories
- Generates prompts
- Performs retrieval
- Calls LLMs directly

Those responsibilities belong to the backend.

---

# Backend Responsibilities

The backend owns:

- Project scanning
- File indexing
- Repository analysis
- Search
- Retrieval
- Context generation
- Prompt generation
- AI communication
- Code intelligence
- File watching

---

# Workspace Architecture

Workspace state is centralized.

```text
WorkspaceManager

↓

WorkspaceTreeService

↓

Explorer

Editor

Quick Open

Search
```

This ensures every feature uses the same project tree.

---

# File Synchronization

Live workspace updates follow this flow:

```text
Operating System

↓

File Watcher

↓

Workspace Event

↓

Event Hub

↓

File Sync Service

↓

Workspace Services

↓

Explorer
```

Future versions will support full incremental tree updates.

---

# Code Intelligence

The TypeScript layer powers IDE functionality.

```text
Project

↓

Program Builder

↓

Language Service

↓

Import Graph

↓

Symbol Graph

↓

Diagnostics

↓

Navigation
```

This enables:

- Go To Definition
- Diagnostics
- Symbol analysis
- Future Rename Symbol
- Find References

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

Prompt Builder

↓

Chat Service

↓

LLM Client

↓

Provider Factory

↓

Ollama / OpenAI
```

Retrieval remains independent from AI providers.

---

# Frontend Architecture

The application uses component composition.

```text
App

├── AppHeader
├── AppToolbar
├── SearchPanel
├── IDELayout
│   ├── Explorer
│   ├── EditorWorkspace
│   └── AIPanel
├── BottomPanel
├── StatusBar
├── CommandPalette
├── QuickOpen
└── ConfirmDialog
```

App.tsx should remain focused on composition only.

---

# React Hooks

Business logic belongs inside reusable hooks.

Current hooks include:

- useWorkspace
- useWorkspaceSync
- useEditor
- useEditorNavigation
- useDiagnostics
- useSearch
- useFileActions
- useQuickOpen
- useLiveFileSync
- useGlobalShortcuts
- useCommandPalette
- useAppCommands

Hooks should encapsulate reusable behaviour rather than UI rendering.

---

# Services

Frontend services include:

- WorkspaceManager
- WorkspaceTreeService
- FileSyncService
- NavigationService
- LanguageServiceManager

Backend services include:

- Scanner
- File Watcher
- File Index
- Search
- Repository Summary
- Program Builder
- Language Service
- Import Graph
- Symbol Graph
- Retrieval
- Context
- Chat
- LLM Providers

Each service should own one responsibility.

---

# Shared Models

Shared models are located exclusively inside:

```text
packages/shared
```

Always import using:

```ts
import type { FileNode } from "@personal-ai/shared";
```

Never duplicate models between frontend and backend.

---

# Coding Standards

## TypeScript

Use:

- Strict typing
- import type
- Explicit interfaces
- Readable names

Avoid:

- any
- Duplicate interfaces
- Unused exports

---

## Components

Each component should have one responsibility.

Large components should be split into reusable children.

---

## Hooks

Hooks should:

- Encapsulate business logic
- Be reusable
- Avoid direct rendering
- Keep state local when appropriate

---

## Services

Services should:

- Be loosely coupled
- Avoid UI concerns
- Be independently testable
- Accept dependencies rather than creating them

---

# Adding a New AI Provider

To add another provider:

1. Implement the provider interface.
2. Register it in the Provider Factory.
3. Add environment configuration.
4. Test the provider.
5. Update documentation.

No application logic should require modification.

---

# Feature Development Workflow

Every feature follows the same lifecycle.

## 1. Planning

Understand the feature.

Review existing architecture.

Identify affected modules.

---

## 2. Design

Define:

- Components
- Hooks
- Services
- Models
- APIs

---

## 3. Implementation

Develop incrementally.

Keep commits small.

---

## 4. Testing

Verify:

- Functionality
- Edge cases
- Integration
- Type safety

---

## 5. Refactoring

Improve:

- Naming
- Readability
- Structure
- Performance

Avoid unnecessary architectural changes.

---

## 6. Documentation

Whenever a feature changes:

Update:

- README
- Development Log
- Roadmap
- Session Context
- AI Context

Architecture changes should also update:

- Architecture.md
- Decisions.md

---

# Git Workflow

Recommended branches:

```text
feature/...

fix/...

refactor/...

docs/...
```

Recommended commit style:

```text
feat:

fix:

refactor:

docs:

test:
```

---

# Best Practices

- Prefer composition over inheritance.
- Keep services small.
- Keep components focused.
- Separate UI from business logic.
- Preserve provider independence.
- Use shared models.
- Document architectural decisions.
- Avoid premature optimisation.

---

# Future Development

The architecture is designed to support:

- Git Integration
- Integrated Terminal
- Workspace Persistence
- Plugin System
- SQLite
- Tree-sitter
- Vector Database
- Semantic Search
- AI Conversations
- Multi-root Workspaces
- Multi-agent AI

These features should integrate without requiring major architectural refactoring.

---

# Final Notes

The project has reached a mature architectural foundation.

Future development should prioritise new IDE capabilities over structural rewrites.

Every new feature should preserve:

- Clean Architecture
- SOLID Principles
- Repository-aware AI
- Strong typing
- Modular services
- Provider independence
- Maintainable code