# Frequently Asked Questions (FAQ)

This document answers common questions about the **Personal AI Code Assistant**.

---

# General

## What is Personal AI Code Assistant?

Personal AI Code Assistant is a repository-aware desktop AI development environment.

Unlike traditional AI chat applications, it understands an entire software project before sending requests to an AI model.

Its goal is to provide accurate, context-aware assistance while supporting both local and cloud-hosted Large Language Models (LLMs).

---

## Who is this project for?

The project is intended for:

- Software developers
- Students learning software architecture
- AI application developers
- Open-source contributors
- Anyone interested in Retrieval-Augmented Generation (RAG)

---

## Is this an IDE?

Not exactly.

The long-term vision is to become an AI-powered development environment.

It combines:

- Code navigation
- Repository understanding
- AI assistance
- Developer tools

Rather than simply adding AI to an editor, the application is designed around repository intelligence.

---

# Installation

## Which operating systems are supported?

Currently developed and tested on:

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

If using local AI:

- Ollama

---

## Does the project require a GPU?

No.

The application itself does not require a GPU.

However, running large local AI models may benefit from one.

Smaller models can run on CPU-only systems, although response times may be slower.

---

# AI Providers

## Which AI providers are supported?

Current:

- Ollama

Architecture ready:

- OpenAI

Planned:

- LM Studio
- OpenRouter
- Claude
- Gemini

---

## Can I use OpenAI?

Yes.

The backend architecture already supports provider abstraction.

To enable OpenAI:

1. Set `LLM_PROVIDER=openai`
2. Configure your API key
3. Select an OpenAI-compatible model

---

## Can I switch providers without changing code?

Yes.

The application communicates through a common `LLMProvider` interface.

Changing providers only requires updating the configuration.

---

## Why support multiple providers?

Different providers offer different strengths.

Examples:

- Local privacy
- Lower cost
- Better reasoning
- Faster responses
- Offline development

The architecture allows developers to choose the provider that best fits their workflow.

---

# Repository Understanding

## Why scan the project first?

Scanning allows the application to understand:

- Project structure
- File locations
- Repository statistics
- Search indexes

This information is reused throughout the application.

---

## Why not send the whole repository to the AI?

Large repositories exceed model context limits.

Instead, the application:

1. Understands the repository
2. Retrieves only relevant files
3. Builds an optimised context
4. Sends a much smaller prompt

Benefits include:

- Lower API costs
- Faster responses
- Better accuracy
- Improved scalability

---

## What is Retrieval-Augmented Generation (RAG)?

RAG combines traditional search with AI.

Workflow:

```text
Question

↓

Retrieval

↓

Relevant Files

↓

Context

↓

AI Response
```

This enables repository-aware answers instead of relying solely on the AI model's internal knowledge.

---

# Architecture

## Why use Node.js instead of Rust?

Node.js provides:

- Excellent TypeScript support
- Mature AI libraries
- Strong filesystem APIs
- Fast development iteration
- Easy integration with the React frontend

---

## Why use Tauri instead of Electron?

Tauri offers:

- Smaller application size
- Lower memory usage
- Better performance
- Native desktop integration
- Rust-based runtime

---

## Why use a shared package?

Shared models live inside:

```text
packages/shared
```

Benefits include:

- No duplicate interfaces
- Better type safety
- Easier maintenance
- Consistent data models

---

## Why use Dependency Injection?

Dependency Injection provides:

- Loose coupling
- Easier testing
- Better extensibility
- Cleaner architecture

---

# Development

## Where should new shared models be added?

Always inside:

```text
packages/shared
```

Import them using:

```ts
import type { ... } from "@personal-ai/shared";
```

Never duplicate shared models in the frontend or backend.

---

## Where should business logic live?

Business logic belongs in the backend.

Frontend responsibilities are limited to:

- Rendering UI
- Handling user interactions
- Calling backend APIs

---

## Why are custom React hooks used?

Custom hooks:

- Separate UI from logic
- Improve code reuse
- Simplify components
- Make testing easier

---

## How do I add a new AI provider?

1. Implement the `LLMProvider` interface.
2. Register the provider in the Provider Factory.
3. Add configuration support.
4. Test the provider.
5. Update the documentation.

No other business logic should need modification.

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
- Diff viewing
- AI-assisted commit messages

---

## Will the application support AI code editing?

Yes.

Future versions will support:

- Safe file editing
- Patch generation
- Refactoring
- Documentation generation
- Unit test generation

All AI-generated changes will require developer approval before being applied.

---

## Will there be plugin support?

Yes.

The long-term vision includes a modular plugin system for:

- Languages
- Frameworks
- AI providers
- Developer tools

---

# Contributing

## How can I contribute?

Contributions are welcome.

Please:

- Follow the project architecture.
- Use strong TypeScript typing.
- Keep services modular.
- Update documentation where necessary.
- Submit tested changes.

---

## Where should I start?

Recommended reading order:

1. `README.md`
2. `installation.md`
3. `development.md`
4. `02-architecture.md`
5. `06-roadmap.md`

These documents provide a complete understanding of the project.

---

# Need More Help?

If your question is not answered here:

- Read the project documentation.
- Review the architecture guide.
- Check the development guide.
- Open an issue or start a discussion (when the project becomes public).

---

# Summary

The Personal AI Code Assistant is designed to be:

- Repository-aware
- AI provider independent
- Modular
- Extensible
- Maintainable
- Developer focused

Its architecture prioritises long-term scalability while remaining approachable for contributors and learners.