# Session Context

Last Updated

2026-07-17

---

# Project

Personal AI Code Assistant

---

# Current Phase

Phase 6 – Search Engine (Debugging)

---

# Current Status

## Backend

### Completed

- Express backend
- Health API
- Recursive directory scanner
- Ignore rules
- Project indexing
- Project statistics
- Search service
- File reader service

### Current APIs

GET /health

POST /scan

POST /index

POST /search

POST /file

---

## Frontend

### Completed

- React + Vite
- Tauri setup
- API service layer
- IDE layout
- Explorer
- Recursive ExplorerNode
- File Viewer
- Search Bar
- Search Results
- File selection
- File highlighting
- Folder expand/collapse
- Auto-scroll selected file
- Auto-expand selected file path

### In Progress

- Search debugging
- Explorer synchronization

---

# Current Architecture

Desktop (React + Tauri)
        │
        ▼
API Layer
        │
        ▼
Express Backend
        │
        ├───────────────┐
        ▼               ▼
 Scanner Service   Indexing Service
        │               │
        ▼               ▼
 File Tree      Project Index
        │               │
        └───────┬───────┘
                ▼
         Search Service
                │
                ▼
          File Reader
                │
                ▼
         Local File System

---

# Current Folder Structure

server/
│
├── routes/
│   ├── health.ts
│   ├── scan.ts
│   ├── index.ts
│   ├── search.ts
│   └── file.ts
│
├── services/
│   ├── scanner/
│   ├── indexing/
│   │   ├── ProjectIndex.ts
│   │   ├── IndexedFile.ts
│   │   ├── indexProject.ts
│   │   ├── generateProjectStats.ts
│   │   └── projectStore.ts
│   │
│   ├── search/
│   └── file/
│
└── types/

apps/
└── desktop/
    ├── components/
    │   ├── Explorer/
    │   ├── FileViewer/
    │   ├── SearchBar/
    │   ├── SearchResults/
    │   └── IDELayout/
    │
    ├── services/
    └── types/

docs/

packages/

---

# Completed Features

## Backend

- Express backend
- Health endpoint
- Recursive scanner
- Ignore rules
- Scan API
- File Reader API
- Project Index
- Project Statistics
- Search API

## Frontend

- IDE layout
- Recursive Explorer
- Folder expand/collapse
- Selected file highlight
- File Viewer
- Search Bar
- Search Results
- Search → File Viewer integration
- Auto-scroll selected file
- Auto-expand Explorer path

---

# Current Issue

Project indexing is not shared correctly.

Observed behavior:

- `/index` reports successful indexing.
- `/search` reports:
  - Indexed files: 0
- Search returns no results.
- Explorer cannot always expand folders from search results because the shared index/search workflow is still being finalized.

Currently investigating:

- Shared `ProjectIndex` instance.
- `projectStore.ts`.
- Search route.
- Index population.
- Relative path consistency.

---

# Important Decisions

- Node.js backend
- Express API
- React + Tauri desktop application
- Clean Architecture
- Recursive FileNode tree
- Singleton ProjectIndex
- Multiple indexes:
  - Path
  - Name
  - Extension
- Relative paths normalized using `/`
- Folder-first sorting
- Centralized Explorer expansion state

---

# Known Future Work

## Phase 7

AI Context Builder

- Read source files
- Chunk files
- Extract metadata
- Build dependency graph
- Generate project context

## Phase 8

Embeddings

- Vector database
- Semantic search

## Phase 9

LLM Integration

- AI chat
- Code explanation
- Code generation
- Project-aware prompts

---

# Notes for AI

When continuing development:

- Review the project architecture before making changes.
- Preserve Clean Architecture.
- Use the shared `ProjectIndex` instance.
- Normalize all project relative paths using forward slashes (`/`).
- Keep Explorer, Search, and File Viewer synchronized.
- Complete the search pipeline before starting AI Context Builder.
- Prefer incremental, well-tested changes.