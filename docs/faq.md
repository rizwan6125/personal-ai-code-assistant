# Frequently Asked Questions (FAQ)

This document answers common questions about the **Personal AI Code Assistant**.

---

# General

## What is Personal AI Code Assistant?

Personal AI Code Assistant is a repository-aware desktop AI development environment built with **React**, **Tauri**, **Express**, and **TypeScript**.

Unlike traditional AI chat applications, it scans, indexes, analyses, and understands an entire software repository before communicating with an AI model.

The goal is to provide accurate, context-aware AI assistance while remaining modular, extensible, and compatible with both local and cloud-hosted Large Language Models (LLMs).

---

## Who is this project for?

The project is intended for:

- Software developers
- AI application developers
- Students learning software architecture
- Open-source contributors
- Developers interested in Retrieval-Augmented Generation (RAG)
- Developers building local AI tools

---

## Is this an IDE?

The project is evolving into a complete AI-powered desktop IDE.

Current features include:

- Project Explorer
- Monaco Editor
- Multi-tab editing
- Search
- Breadcrumb navigation
- Command Palette
- AI Panel
- Theme system
- Diagnostics
- Go To Definition
- Live workspace synchronization foundation

Future versions will include:

- Git integration
- Integrated terminal
- AI conversations
- Workspace persistence
- Plugin support

---

# Installation

## Which operating systems are supported?

Currently tested on:

- Windows 10
- Windows 11

Planned support:

- Linux
- macOS

---

## What software is required?

Development requires:

- Node.js 20+
- npm
- Rust
- Git
- Tauri CLI

For local AI:

- Ollama

---

## Does the project require a GPU?

No.

The application itself does not require a GPU.

Large local language models may benefit from GPU acceleration, while smaller models can run on CPU-only systems with slower response times.

---

# AI Providers

## Which AI providers are supported?

Current:

- Ollama

Architecture Ready:

- OpenAI

Planned:

- LM Studio
- OpenRouter
- Claude
- Gemini

---

## Can I switch providers?

Yes.

The backend communicates through a common `LLMProvider` interface.

Changing providers only requires updating configuration.

No application code should require modification.

---

## Why support multiple providers?

Different providers offer different advantages.

Examples include:

- Local privacy
- Offline development
- Lower API costs
- Faster responses
- Better reasoning
- Enterprise deployment

The architecture is intentionally provider-independent.

---

# Repository Intelligence

## Why scan the project first?

Scanning allows the application to build repository intelligence including:

- Project tree
- File index
- Repository summary
- TypeScript Program
- Import Graph
- Symbol Graph
- Language Service
- Embeddings
- Workspace watcher

These components are reused across the IDE.

---

## Why not send the entire repository to the AI?

Most repositories exceed LLM context limits.

Instead, the application:

1. Understands the repository
2. Retrieves relevant files
3. Builds repository-aware context
4. Sends only necessary information

Benefits include:

- Lower token usage
- Lower API costs
- Better responses
- Faster AI generation
- Better scalability

---

## What is Retrieval-Augmented Generation (RAG)?

RAG combines repository search with AI.

```text
Question

↓

Retrieval

↓

Relevant Files

↓

Context Builder

↓

Prompt Builder

↓

AI Response
```

This allows AI responses to be based on the actual repository rather than only the model's internal knowledge.

---

# Code Intelligence

## What code intelligence features are available?

Current features include:

- Go To Definition
- TypeScript diagnostics
- Symbol graph
- Import graph
- Language Service
- Repository indexing

Planned:

- Find References
- Rename Symbol
- Code Actions
- Semantic Search

---

## How does Go To Definition work?

During indexing the application builds:

- TypeScript Program
- Language Service
- Symbol Graph

The editor uses this information to navigate directly to symbol definitions.

---

## What is the Symbol Graph?

The Symbol Graph stores information about repository symbols such as:

- Functions
- Classes
- Interfaces
- Variables
- Types

It forms the foundation for future intelligent navigation.

---

## What is the Import Graph?

The Import Graph tracks dependencies between project files.

Future features such as dependency analysis and repository visualization will build upon it.

---

# Live Workspace

## Does the Explorer update automatically?

The backend already includes a file watcher using **Chokidar**.

Workspace events are broadcast to the desktop application.

Live synchronization is currently under active development and will replace full project rescans.

---

## Why do file updates sometimes appear after a delay?

During Version 1 development, some operations still trigger a full project scan instead of incremental tree updates.

This behavior is temporary and will be replaced by real-time workspace synchronization.

---

# Architecture

## Why use Node.js instead of Rust?

Node.js provides:

- Excellent TypeScript support
- Mature AI ecosystem
- Rich filesystem APIs
- Strong tooling
- Faster development

---

## Why use Tauri instead of Electron?

Tauri provides:

- Smaller binaries
- Lower memory usage
- Native desktop integration
- Better performance
- Rust runtime

---

## Why use a shared package?

All shared models are located inside:

```text
packages/shared
```

Benefits include:

- Single source of truth
- Better type safety
- No duplicated interfaces
- Easier maintenance

---

## Why use Dependency Injection?

Dependency Injection enables:

- Loose coupling
- Easier testing
- Better extensibility
- Provider replacement
- Cleaner architecture

---

# Development

## Where should shared models be added?

Always inside:

```text
packages/shared
```

Import using:

```ts
import type { ... } from "@personal-ai/shared";
```

Never duplicate shared interfaces.

---

## Where should business logic live?

Frontend:

- Rendering
- User interaction
- API communication

Backend:

- Repository scanning
- Indexing
- Retrieval
- Prompt generation
- AI communication
- Code intelligence

---

## Why are custom React hooks used?

Hooks encapsulate business logic.

Examples include:

- useWorkspace
- useEditor
- useSearch
- useFileActions
- useDiagnostics
- useWorkspaceSync
- useLiveFileSync
- useQuickOpen

This keeps React components focused on rendering.

---

## How do I add a new AI provider?

1. Implement the `LLMProvider` interface.
2. Register the provider with the Provider Factory.
3. Add configuration support.
4. Test the provider.
5. Update documentation.

No existing business logic should require modification.

---

# Future Plans

## Will semantic search be added?

Yes.

Future versions will support:

- Vector embeddings
- Hybrid retrieval
- Semantic code search
- Similarity search
- Reranking

---

## Will Git integration be supported?

Yes.

Planned features include:

- Repository status
- Branch switching
- Commit history
- Diff viewer
- AI-assisted commit messages

---

## Will AI edit files automatically?

AI-generated edits will always require developer approval before being applied.

Future editing features include:

- Safe patch generation
- Refactoring
- Documentation generation
- Test generation

---

## Will plugin support be added?

Yes.

The long-term vision includes plugins for:

- Languages
- Frameworks
- AI providers
- Developer tools
- Repository integrations

---

# Contributing

## How can I contribute?

Please:

- Follow Clean Architecture
- Use strong TypeScript typing
- Keep services modular
- Update documentation
- Submit tested changes

---

## Where should I start?

Recommended reading order:

1. README.md
2. installation.md
3. development.md
4. 02-architecture.md
5. 06-roadmap.md

These documents provide a complete overview of the project architecture and development workflow.

---

# Need More Help?

If your question is not answered here:

- Review the documentation
- Read the architecture guide
- Check the developer guide
- Open an issue or discussion (when the project becomes public)

---

# Summary

The Personal AI Code Assistant is designed to be:

- Repository-aware
- AI provider independent
- Modular
- Extensible
- Type-safe
- Developer focused
- Code-intelligence driven

Its architecture prioritises long-term scalability while remaining approachable for contributors and learners.