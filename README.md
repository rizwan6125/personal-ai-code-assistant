# Personal AI Code Assistant

> An AI-powered desktop IDE that understands your entire codebase before generating intelligent, repository-aware assistance.

![Version](https://img.shields.io/badge/Version-v1.0-blue)
![Status](https://img.shields.io/badge/Status-Active-success)
![Backend](https://img.shields.io/badge/Backend-Complete-success)
![Frontend](https://img.shields.io/badge/Frontend-Version%201%20In%20Progress-orange)
![License](https://img.shields.io/badge/License-Personal-blue)

---

# Overview

**Personal AI Code Assistant** is a desktop AI-powered development environment built using **React**, **TypeScript**, **Tauri**, **Express**, and **Monaco Editor**.

Unlike traditional AI chat applications that only understand pasted snippets, this application scans, indexes, analyses and understands an entire software repository before communicating with an AI model.

Its architecture combines:

- Repository-aware Retrieval-Augmented Generation (RAG)
- Intelligent project indexing
- TypeScript Language Service
- Symbol analysis
- Modular AI providers
- Modern IDE capabilities

The long-term objective is to build a developer-first AI IDE comparable to Cursor and Windsurf while remaining modular, extensible and fully under developer control.

---

# Current Status

## Version 1

Approximately **80% complete**

### Backend

✅ Feature Complete

### Frontend

🚧 Advanced IDE Features in Progress

Current work focuses on turning the application into a complete desktop IDE rather than a proof of concept.

---

# Screenshots

Screenshots will be updated as Version 1 progresses.

| Explorer | Editor |
|----------|--------|
| Coming Soon | Coming Soon |

| AI Panel | Problems Panel |
|----------|----------------|
| Coming Soon | Coming Soon |

---

# Core Features

## Workspace

- Recursive project scanner
- Intelligent workspace indexing
- Multi-tab editor
- Monaco Editor integration
- Folder-first Explorer
- Breadcrumb navigation
- Search panel
- Theme system
- Status bar
- Command Palette
- Quick Open (Ctrl + P)
- Workspace persistence
- Modern IDE layout

---

## Repository Intelligence

- Recursive project scanning
- File indexing
- Repository statistics
- Repository summary generation
- Cross-platform path handling
- Ignore rules
- Fast filename lookup
- Project vocabulary generation

---

## TypeScript Intelligence

- TypeScript Program Builder
- Language Service
- Symbol Graph
- Import Graph
- Go To Definition
- Diagnostics
- Problems Panel
- Click-to-navigate diagnostics

---

## AI Pipeline

- Repository-aware RAG
- Query Analyzer
- Keyword Retrieval
- Context Builder
- Prompt Builder
- Context Service
- Chat Service
- AI editing workflow

---

## AI Providers

### Local

- ✅ Ollama
- 🚧 LM Studio

### Cloud

- ✅ OpenAI Architecture
- 🚧 OpenRouter
- 🚧 Claude
- 🚧 Gemini

Provider abstraction allows switching AI providers without changing application logic.

---

# IDE Features

## Completed

- Explorer
- Monaco Editor
- Multi-tab editing
- Search
- Breadcrumbs
- Theme System
- Status Bar
- Command Palette
- AI Panel
- Confirm Dialog
- Diagnostics
- Go To Definition
- Bottom Problems Panel
- Modular React architecture

---

## In Progress

- Live Workspace Synchronisation
- Workspace Tree Incremental Updates
- Quick Open improvements
- Command Palette 2.0
- AI Conversation History

---

## Planned

- Git Integration
- Integrated Terminal
- Streaming AI Responses
- Workspace Memory
- AI Code Review
- AI Refactoring

---

# Architecture

```text
                React + Tauri Desktop
                        │
                        ▼
                Component Layer
                        │
                        ▼
                 Custom React Hooks
                        │
                        ▼
                 Workspace Services
                        │
                        ▼
                  API Service Layer
                        │
                        ▼
                  Express Backend
                        │
      ┌─────────────────┼─────────────────┐
      ▼                 ▼                 ▼
  Scanner          Retrieval         AI Services
      │                 │                 │
      ▼                 ▼                 ▼
 File Index      Context Builder    Prompt Builder
      │                 │                 │
      ▼                 ▼                 ▼
 Language Service   Symbol Graph     Provider Factory
      │                                   │
      └───────────────────────────────────┘
                      │
                      ▼
              Ollama / OpenAI
```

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

## AI

- Retrieval-Augmented Generation (RAG)
- Ollama
- OpenAI-ready architecture

## Workspace

- npm Workspaces
- tsup
- Shared TypeScript package

---

# Project Structure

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
├── docs/
│
└── README.md
```

---

# Installation

```bash
git clone <repository-url>

cd personal-ai-code-assistant

npm install
```

---

# Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=3001

FRONTEND_URL=http://localhost:5173

LLM_PROVIDER=ollama

LLM_MODEL=deepseek-coder:latest

LLM_BASE_URL=http://localhost:11434

LLM_TIMEOUT=30000

LLM_API_KEY=your_openai_api_key
```

---

# Running

Backend

```bash
npm run dev
```

Desktop

```bash
npm run tauri dev
```

---

# API

| Method | Endpoint |
|---------|----------|
| GET | /health |
| POST | /scan |
| POST | /index |
| POST | /search |
| POST | /file |
| POST | /retrieval |
| POST | /assistant |

---

# Development Roadmap

## ✅ Completed

- Project Scanner
- File Indexing
- Search Engine
- Retrieval Pipeline
- AI Context Builder
- Prompt Builder
- Chat Service
- Ollama Integration
- OpenAI-ready Architecture
- Monaco Editor
- Explorer
- Diagnostics
- Symbol Graph
- Import Graph
- Go To Definition
- Problems Panel
- Modular React Architecture

---

## 🚧 Version 1

- Live Workspace Synchronisation
- Incremental Explorer Updates
- Command Palette 2.0
- Quick Open
- AI Conversation History
- Git Integration
- Integrated Terminal

---

## 🔮 Future

- Semantic Search
- SQLite
- Tree-sitter
- Plugin System
- AI Refactoring
- AI Code Review
- AI Documentation
- Workspace Memory
- Multi-Agent Architecture

---

# Documentation

Detailed documentation is available inside the **docs** folder.

- 00-project-tree.md
- 01-project-context.md
- 02-architecture.md
- 03-development-log.md
- 04-next-milestone.md
- 05-decisions.md
- 06-roadmap.md
- 07-session-context.md
- 08-ai-context.md

---

# Design Principles

The project follows:

- Clean Architecture
- SOLID Principles
- Dependency Injection
- Provider Pattern
- Repository-aware AI
- Component Composition
- Custom React Hooks
- Shared Domain Models
- Strong TypeScript Typing
- Incremental Development

---

# Long-Term Vision

The goal is to evolve Personal AI Code Assistant into a fully featured AI-powered desktop IDE capable of:

- Understanding complete software repositories
- Repository-aware AI conversations
- AI-assisted code generation
- AI-assisted refactoring
- AI code review
- AI documentation generation
- AI test generation
- Intelligent project navigation
- Local and cloud AI support
- Workspace memory
- Plugin ecosystem
- Multi-agent development workflows

---

# Contributing

Contributions are welcome.

Please follow:

- Clean Architecture
- SOLID principles
- Shared models from `@personal-ai/shared`
- Strong TypeScript typing
- Single Responsibility Principle
- Existing project structure

---

# License

Currently intended for educational and personal development purposes.

A production open-source licence may be selected in a future release.

---

# Author

Developed as a long-term software engineering project exploring:

- AI-assisted software development
- Repository-aware Retrieval-Augmented Generation
- Modern desktop IDE architecture
- TypeScript language intelligence
- Clean Architecture
- Intelligent developer tooling

---

# Acknowledgements

Inspired by modern AI-powered development environments including Cursor, Windsurf, VS Code, and the open-source AI ecosystem.

---

⭐ If you find this project interesting, consider starring the repository and following its development.