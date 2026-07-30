# Developer Guide

This document describes the architecture, development workflow, coding standards, and best practices used throughout the Personal AI Code Assistant project.

Whether you're contributing new features, fixing bugs, or refactoring existing code, following these guidelines helps keep the project consistent, maintainable, and scalable.

---

# Project Philosophy

The Personal AI Code Assistant is designed around one core principle:

> **The application understands the repository. The AI understands the context.**

Instead of sending an entire repository to an LLM, the application:

1. Scans the project
2. Builds indexes
3. Retrieves relevant files
4. Generates repository-aware context
5. Sends only the necessary information to the AI provider

This approach improves response quality, reduces token usage, lowers API costs, and keeps the architecture provider-independent.

---

# Architecture Principles

The project follows several software engineering principles.

## Clean Architecture

Business logic is isolated from infrastructure.

```text
UI

↓

API Layer

↓

Application Services

↓

Domain Logic

↓

Infrastructure
```

The UI should never contain business logic.

---

## SOLID Principles

The project follows all five SOLID principles.

### Single Responsibility Principle

Every module has one responsibility.

Examples:

- Scanner
- Search
- Retrieval
- Context Builder
- Prompt Builder
- Chat Service

---

### Open / Closed Principle

The system is open for extension but closed for modification.

Adding a new AI provider should only require implementing the `LLMProvider` interface.

---

### Liskov Substitution Principle

All AI providers should be interchangeable.

```text
LLMProvider

├── OllamaProvider
├── OpenAIProvider
├── LMStudioProvider
└── Future Providers
```

---

### Interface Segregation Principle

Keep interfaces focused and small.

Avoid "god interfaces" that contain unrelated responsibilities.

---

### Dependency Inversion Principle

High-level services depend on abstractions rather than concrete implementations.

```text
ChatService

↓

LLMProvider
```

Instead of:

```text
ChatService

↓

OpenAI
```

---

# Project Structure

```text
apps/
    desktop/

server/

packages/
    shared/

docs/
```

Each folder has a clearly defined responsibility.

---

# Frontend Guidelines

The frontend is responsible only for:

- User Interface
- State presentation
- User interactions
- API communication

The frontend should never:

- Read files directly
- Scan projects
- Build AI prompts
- Perform repository retrieval
- Communicate directly with AI providers

Those responsibilities belong to the backend.

---

# Backend Guidelines

The backend contains all application logic.

Responsibilities include:

- Project scanning
- File indexing
- Search
- Retrieval
- Context generation
- Prompt construction
- AI provider communication

---

# Component Architecture

Keep React components small and focused.

Current application composition:

```text
App
├── AppHeader
├── AppToolbar
├── SearchPanel
├── IDELayout
│   ├── Explorer
│   ├── EditorWorkspace
│   └── AIPanel
├── StatusBar
├── ConfirmDialog
└── CommandPalette
```

Large components should be split into reusable child components.

---

# Custom Hooks

Business logic belongs in hooks.

Current hooks:

- useWorkspace
- useEditor
- useSearch
- useFileActions
- useGlobalShortcuts
- useCommandPalette
- useAppCommands
- useEdit

Components should focus primarily on rendering.

---

# Shared Models

All shared models live inside:

```text
packages/shared
```

Import models using:

```ts
import type { FileNode } from "@personal-ai/shared";
```

Never duplicate interfaces between the frontend and backend.

---

# Backend Services

Each backend service should have one responsibility.

Current services include:

```text
scanner/

indexing/

search/

retrieval/

context/

llm/

chat/
```

Services should remain loosely coupled and independently testable.

---

# AI Architecture

The AI pipeline is intentionally modular.

```text
User Question

↓

Retrieval

↓

Context Builder

↓

Prompt Builder

↓

LLM Provider

↓

AI Response
```

Retrieval should never depend on any specific AI provider.

---

# Adding a New AI Provider

To add support for a new provider:

1. Implement the `LLMProvider` interface
2. Register it with the Provider Factory
3. Add configuration support
4. Test the provider
5. Update documentation

No existing business logic should need modification.

---

# Coding Standards

## TypeScript

Always use:

- Strong typing
- Explicit interfaces
- `import type`
- Strict mode

Avoid:

- `any`
- Duplicate interfaces
- Unused exports

---

## Naming

Use descriptive names.

Good examples:

```text
ProjectIndexStore

ContextBuilder

PromptBuilder

KeywordRetriever
```

Avoid abbreviations or unclear names.

---

## Components

Each component should have a single responsibility.

Example:

```text
Explorer

StatusBar

SearchPanel

CommandPalette
```

Avoid creating components that perform multiple unrelated tasks.

---

## Hooks

Hooks should encapsulate reusable logic.

Good:

```text
useSearch

useWorkspace

useEditor
```

Avoid hooks that manage unrelated concerns.

---

## Services

Services should:

- Be modular
- Avoid global state where possible
- Accept dependencies via constructor injection
- Be easy to unit test

---

# Development Workflow

Every feature follows the same process.

## 1. Planning

- Understand the requirement
- Review existing architecture
- Identify affected modules

---

## 2. Design

Determine:

- Components
- Services
- Models
- APIs

---

## 3. Implementation

Develop incrementally.

Avoid large, difficult-to-review changes.

---

## 4. Testing

Verify:

- Functionality
- Edge cases
- Integration

---

## 5. Refactoring

Improve:

- Readability
- Naming
- Structure
- Performance

---

## 6. Documentation

Update documentation whenever:

- Architecture changes
- APIs change
- New features are added
- Project structure changes

---

# Git Workflow

Recommended branch naming:

```text
feature/command-palette

feature/git-integration

fix/search-results

docs/readme-update
```

Commit messages should be concise and descriptive.

Examples:

```text
feat: add assistant API

feat: implement command palette

fix: improve search performance

refactor: simplify editor state

docs: update architecture guide
```

---

# Documentation

Project documentation is maintained in the `docs/` directory.

Keep documentation synchronised with implementation.

Whenever a feature is completed:

- Update the roadmap
- Update the development log
- Update the session context
- Update the AI context if architectural changes occurred

---

# Future Development Priorities

Current priorities are:

1. Command Palette 2.0
2. Quick Open
3. AI Conversation History
4. Git Integration
5. Integrated Terminal
6. Problems Panel

Major architectural refactoring should be avoided unless it solves a significant design issue.

---

# Best Practices

- Prefer composition over inheritance.
- Keep modules small and focused.
- Avoid premature optimisation.
- Write self-explanatory code.
- Keep UI and business logic separate.
- Maintain provider independence.
- Preserve modularity when adding new features.
- Document significant architectural decisions.

---

# Final Notes

The project's architecture is intentionally designed to evolve over time without requiring large-scale rewrites.

Every new feature should integrate cleanly into the existing structure while preserving:

- Clean Architecture
- SOLID principles
- Strong TypeScript typing
- Modular services
- Provider-independent AI integration
- Repository-aware design

Following these guidelines will help ensure the Personal AI Code Assistant remains maintainable, scalable, and easy to extend as it grows.