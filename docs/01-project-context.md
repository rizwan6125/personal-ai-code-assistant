# Project Context

# Vision

Build a **Personal AI Code Assistant / AI IDE** that deeply understands my software projects, provides intelligent code assistance, and becomes my primary local development environment powered by local or cloud LLMs.

The long-term vision is to create a desktop application comparable to VS Code + Cursor, but fully tailored to my workflow, projects, and AI-assisted development.

---

# Primary Goals

## Project Understanding

- Scan entire software projects.
- Build a complete project tree.
- Read and edit source files.
- Index project files.
- Maintain project metadata.
- Understand project architecture.

## Intelligent Search

- Search files.
- Search symbols.
- Search code snippets.
- Keyword retrieval.
- Semantic retrieval.
- Context-aware project search.

## AI Assistance

- AI-powered code editing.
- AI project review.
- AI code explanation.
- AI refactoring.
- Automatic project context generation.
- Context-aware conversations.
- Persistent AI conversations (planned).

## IDE Features

- Multi-tab editor.
- File Explorer.
- Breadcrumb navigation.
- Search panel.
- Command Palette.
- Theme system.
- Status bar.
- Unsaved file protection.
- Keyboard shortcuts.
- Workspace management.

---

# Future Goals

- Quick Open (Ctrl + P)
- Advanced Command Palette
- Git integration
- Integrated terminal
- Problems panel
- Diagnostics
- AI chat history
- Streaming AI responses
- Plugin architecture
- Workspace settings
- Project profiles
- Multi-project support

---

# Non Goals (Current Scope)

The following features are intentionally out of scope for the current development phase:

- AI autocomplete
- Autonomous AI agents
- Automatic Git commits
- Cloud project hosting
- Real-time collaboration
- Multi-user editing
- CI/CD integration
- Mobile application

These may be considered in future versions after the core IDE is complete.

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

## AI

- Ollama (Primary)
- OpenAI API (Optional Provider)
- Provider Abstraction Layer

## Retrieval

- Keyword Retrieval
- Semantic Retrieval
- Context Builder

## Shared Package

- Shared TypeScript models
- Shared interfaces
- Shared API types

## Future Technologies

- Tree-sitter
- SQLite
- Vector Database
- Embedding Models
- Git Integration
- Terminal Integration
- Plugin SDK

---

# Current Development Status

## Backend

✅ Architecture complete

- Dependency Injection
- LLM Provider Factory
- Chat Service
- Context Service
- Semantic Retrieval
- Assistant API
- Integration tests

## Frontend

✅ Core IDE complete

- Explorer
- Editor
- Multi-tabs
- Breadcrumbs
- Search
- AI Panel
- Theme System
- Command Palette (initial version)
- Confirm Dialog
- Status Bar
- Modular React architecture
- Custom hooks architecture

---

# Current Phase

**Phase 16 Completed – Frontend Architecture Refactoring**

The application has transitioned from a prototype into a modular, maintainable architecture using reusable components and custom hooks.

The next development phase focuses on implementing advanced IDE capabilities rather than further architectural refactoring.

---

# Immediate Next Milestone

Phase 17 – Advanced IDE Features

1. Command Palette 2.0
2. Quick Open (Ctrl + P)
3. AI Chat History
4. Git Integration
5. Integrated Terminal
6. Problems Panel