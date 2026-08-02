# Project Folder Structure

The project follows a modular **npm Workspace monorepo** architecture.

```text
personal-ai-code-assistant/
│
├── apps/
│   └── desktop/
│       │
│       ├── components/
│       │   ├── AI/
│       │   ├── App/
│       │   ├── BottomPanel/
│       │   ├── CommandPalette/
│       │   ├── Common/
│       │   ├── Editor/
│       │   ├── Explorer/
│       │   ├── QuickOpen/
│       │   └── Search/
│       │
│       ├── context/
│       │
│       ├── editor/
│       │
│       ├── hooks/
│       │
│       ├── layouts/
│       │
│       ├── services/
│       │   ├── workspace/
│       │   ├── diagnostics/
│       │   ├── navigation/
│       │   ├── sync/
│       │   └── api/
│       │
│       ├── types/
│       ├── utils/
│       ├── styles/
│       │
│       ├── App.tsx
│       └── main.tsx
│
│
├── server/
│   │
│   ├── config/
│   │
│   ├── routes/
│   │
│   ├── services/
│   │   ├── analysis/
│   │   ├── chat/
│   │   ├── code-intelligence/
│   │   ├── context/
│   │   ├── embeddings/
│   │   ├── file/
│   │   ├── file-watcher/
│   │   ├── indexing/
│   │   ├── llm/
│   │   ├── repository/
│   │   ├── retrieval/
│   │   └── scanner/
│   │
│   ├── app.ts
│   └── index.ts
│
│
├── packages/
│   └── shared/
│       ├── types/
│       ├── enums/
│       ├── interfaces/
│       └── index.ts
│
│
├── docs/
│   ├── 00-project-tree.md
│   ├── 01-project-context.md
│   ├── 02-architecture.md
│   ├── 03-development-log.md
│   ├── 04-next-milestone.md
│   ├── 05-decisions.md
│   ├── 06-roadmap.md
│   ├── 07-session-context.md
│   └── 08-ai-context.md
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

# Folder Responsibilities

## apps/desktop

Contains the complete desktop IDE built using React, TypeScript, Vite and Tauri.

Major responsibilities include:

- Explorer
- Monaco Editor
- AI Panel
- Search
- Diagnostics
- Bottom Panel
- Quick Open
- Command Palette
- Theme System
- Workspace Management
- File Synchronisation
- Navigation
- Language Service integration

---

## server

Contains the backend responsible for repository analysis and AI orchestration.

Major modules include:

- Recursive Scanner
- Project Indexer
- File Watcher
- Retrieval Pipeline
- Context Builder
- Prompt Builder
- Chat Service
- AI Providers
- Repository Analysis
- TypeScript Language Intelligence
- Import Graph
- Symbol Graph

---

## packages/shared

Contains all shared domain models used by both the frontend and backend.

Examples include:

- FileNode
- SearchResult
- AIContext
- RetrievalResult
- Diagnostics
- Navigation
- Workspace Events
- Language Service models

No shared types should be duplicated elsewhere in the repository.

---

## docs

Project documentation.

This directory is continuously updated throughout development and contains:

- Architecture
- Roadmap
- Decisions
- Session context
- AI context
- Development history

---

# High-Level Architecture

```text
React Desktop
      │
      ▼
Custom Hooks
      │
      ▼
Workspace Services
      │
      ▼
REST API
      │
      ▼
Express Backend
      │
 ┌────┼───────────────┐
 ▼    ▼               ▼
Scanner Retrieval  AI Services
 │      │              │
 ▼      ▼              ▼
Index Context     Prompt Builder
 │      │              │
 └──────┴──────────────┘
            │
            ▼
      Ollama / OpenAI
```

---

# Current Status

## Backend

✅ Repository Scanner

✅ Project Indexing

✅ Search Engine

✅ Retrieval Pipeline

✅ Repository Analysis

✅ TypeScript Language Service

✅ Symbol Graph

✅ Import Graph

✅ AI Provider Abstraction

✅ Assistant API

---

## Frontend

✅ Explorer

✅ Monaco Editor

✅ Multi-tab Editing

✅ Search

✅ Breadcrumb Navigation

✅ Diagnostics

✅ Bottom Panel

✅ Go To Definition

✅ Theme System

✅ AI Panel

✅ Command Palette

✅ Quick Open

🚧 Live Workspace Synchronisation

---

# Design Philosophy

The repository is organised around **features** rather than individual pages.

Each module has a single responsibility and can evolve independently, making the project easier to maintain, test and extend as additional IDE capabilities are introduced.