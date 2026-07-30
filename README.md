# Personal AI Code Assistant

> An AI-powered desktop IDE that understands your entire codebase before generating answers.

![Status](https://img.shields.io/badge/Status-Active-green)
![Backend](https://img.shields.io/badge/Backend-Complete-success)
![Frontend](https://img.shields.io/badge/Frontend-In%20Progress-orange)
![License](https://img.shields.io/badge/License-Personal-blue)

---

# Overview

**Personal AI Code Assistant** is a repository-aware desktop development environment built with **React**, **Tauri**, **Express**, and **TypeScript**.

Unlike traditional AI chat applications that only understand pasted code snippets, this application first scans, indexes, and analyses an entire software project before communicating with an AI model.

The goal is to provide accurate, repository-aware AI assistance while remaining modular, extensible, and compatible with both local and cloud-hosted Large Language Models (LLMs).

---

# Screenshots

> Screenshots will be added as development progresses.

| Explorer | Editor |
|----------|--------|
| *(Coming Soon)* | *(Coming Soon)* |

| Search | AI Panel |
|---------|----------|
| *(Coming Soon)* | *(Coming Soon)* |

---

# Features

## Repository Understanding

- Recursive project scanner
- Intelligent file indexing
- Fast filename search
- Repository statistics
- Folder-first explorer
- Cross-platform path handling

---

## AI Pipeline

- Retrieval-Augmented Generation (RAG)
- Keyword retrieval
- Semantic retrieval foundation
- Context Builder
- Prompt Builder
- Repository-aware AI context

---

## Desktop IDE

- Explorer
- Monaco Editor
- Multi-tab editing
- Breadcrumb navigation
- Search panel
- AI editing panel
- Theme system
- Status bar
- Command Palette

---

## AI Providers

### Local

- Ollama ✅
- LM Studio *(planned)*

### Cloud

- OpenAI *(architecture ready)*
- OpenRouter *(planned)*
- Claude *(planned)*
- Gemini *(planned)*

---

# Current Status

## Backend

✅ Complete for current scope

Completed:

- Dependency Injection
- Search Engine
- Retrieval Pipeline
- Context Builder
- Prompt Builder
- Chat Service
- Provider Factory
- Ollama Integration
- Assistant API
- Integration Tests

---

## Frontend

🟡 Active Development

Completed:

- IDE Layout
- Explorer
- Monaco Editor
- Search
- Theme System
- AI Panel
- Command Palette
- Modular Architecture

Current Focus:

- Command Palette 2.0
- Quick Open
- AI Conversation History
- Git Integration
- Integrated Terminal

---

# Architecture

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
 ┌────────┼─────────────┬─────────────┐
 ▼        ▼             ▼             ▼
Scanner Retrieval   Context      Chat Service
Service  Service    Service            │
 │        │             │              │
 ▼        ▼             ▼              ▼
Index   Context    Prompt Builder   LLM Client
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

## Desktop

- Tauri

## Backend

- Node.js
- Express
- TypeScript

## Workspace

- npm Workspaces
- Shared TypeScript Package
- tsup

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

Create a `.env` file inside the server directory.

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

# Running the Project

## Start Backend

```bash
npm run dev
```

---

## Start Desktop

```bash
npm run tauri dev
```

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/health` | Server health |
| POST | `/scan` | Scan project |
| POST | `/index` | Build index |
| POST | `/search` | Search project |
| POST | `/file` | Read file |
| POST | `/retrieval` | Repository retrieval |
| POST | `/assistant` | AI assistant |

---

# Roadmap

## ✅ Completed

- Project Scanner
- File Indexing
- Search Engine
- Retrieval Pipeline
- AI Context Builder
- Ollama Integration
- IDE Layout
- Explorer
- Monaco Editor
- Frontend Architecture Refactoring

---

## 🚧 In Progress

- Command Palette 2.0
- Quick Open
- AI Conversation History
- Git Integration
- Integrated Terminal
- Problems Panel

---

## 🔮 Future

- Semantic Search
- Tree-sitter Integration
- SQLite
- AI Code Review
- AI Refactoring
- AI Documentation
- Plugin System
- Workspace Memory
- Multi-Agent Support

---

# Documentation

Detailed documentation is available inside the **docs/** directory.

| File | Description |
|------|-------------|
| `00-project-tree.md` | Project folder structure |
| `01-project-context.md` | Vision and objectives |
| `02-architecture.md` | System architecture |
| `03-development-log.md` | Development history |
| `04-next-milestone.md` | Current milestone |
| `05-decisions.md` | Architecture decisions |
| `06-roadmap.md` | Development roadmap |
| `07-session-context.md` | Current project state |
| `08-ai-context.md` | AI continuation context |

---

# Contributing

Contributions are welcome.

Please:

- Follow Clean Architecture
- Maintain SOLID principles
- Use shared models from `@personal-ai/shared`
- Update documentation where appropriate
- Keep components and services focused on a single responsibility

---

# License

Currently intended for educational and personal development purposes.

A production open-source licence may be selected in a future release.

---

# Author

Developed as a long-term software engineering project exploring:

- AI-assisted software development
- Retrieval-Augmented Generation (RAG)
- Desktop application development
- Clean Architecture
- Repository-aware AI systems

---

# Acknowledgements

Inspired by modern AI development tools, Retrieval-Augmented Generation (RAG), and the open-source community.

---

⭐ If you find this project interesting, consider starring the repository and following its development.