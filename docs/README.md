# Personal AI Code Assistant

> A desktop AI-powered code assistant that understands an entire software project instead of relying on manually copied code snippets.

---

# 📖 Overview

As software projects grow, providing enough context to AI assistants becomes increasingly difficult. Copying files into ChatGPT is slow, error-prone, and loses the broader understanding of the project.

**Personal AI Code Assistant** solves this by scanning, indexing, and understanding a local project before interacting with an AI model.

Rather than being another code editor with AI, this project focuses on building a project-aware assistant that understands the structure and context of an entire codebase.

---

# ✨ Features

## Current Features

- 📁 Recursive project scanner
- 📂 VS Code–style file explorer
- 📄 File viewer
- 🔍 Project indexing
- 🔎 Fast filename search
- 📊 Project statistics
- 🖥 Desktop application (Tauri)
- ⚡ Express backend API
- 🎯 Clean Architecture

## Planned Features

- 🧠 AI Context Builder
- 📦 Dependency Graph
- 🧩 Tree-sitter Parsing
- 🔍 Semantic Search
- 🤖 Project-aware AI Chat
- 💬 Conversation Memory
- 📝 Code Explanation
- 🛠 Code Generation
- 📚 Session Continuation

---

# 🎯 Goals

The application should be able to:

- Scan an entire project
- Display project structure
- Open and read files
- Index project metadata
- Search project files
- Build AI-ready project context
- Answer questions about the project
- Continue previous development sessions
- Work completely on the local machine

---

# ❌ Non Goals (Version 1)

Version 1 intentionally excludes:

- AI autocomplete
- Automatic file editing
- Git automation
- Multi-agent workflows
- AI refactoring
- Cloud-based project storage

The initial focus is on building a solid foundation.

---

# 🛠 Technology Stack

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

## Future Technologies

- Tree-sitter
- SQLite
- OpenAI API
- Ollama
- Vector Database (if required)

---

# 🏗 Architecture

```
                React + Tauri Desktop
                        │
                        ▼
                 API Service Layer
                        │
                        ▼
                 Express Backend
                        │
      ┌──────────┬──────────┬──────────┬──────────┐
      ▼          ▼          ▼          ▼
   Scanner    Indexer     Search   File Reader
      │          │          │          │
      └──────────┴──────────┴──────────┘
                     │
                     ▼
              Local File System
```

### Frontend Responsibilities

- Explorer
- File Viewer
- Search UI
- IDE Layout
- User interactions

### Backend Responsibilities

- File system access
- Recursive scanning
- Project indexing
- Search
- File reading
- AI services (future)

Business logic remains entirely inside the backend.

---

# 📂 Project Structure

```
personal-ai-code-assistant/

├── apps/
│   └── desktop/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Explorer/
│       │   │   ├── FileViewer/
│       │   │   ├── IDELayout/
│       │   │   ├── SearchBar/
│       │   │   └── SearchResults/
│       │   │
│       │   ├── services/
│       │   ├── types/
│       │   └── App.tsx
│       │
│       └── src-tauri/
│
├── server/
│   └── src/
│       ├── routes/
│       │   ├── health.ts
│       │   ├── scan.ts
│       │   ├── file.ts
│       │   ├── index.ts
│       │   └── search.ts
│       │
│       ├── services/
│       │   ├── scanner/
│       │   ├── indexing/
│       │   ├── search/
│       │   └── file/
│       │
│       ├── types/
│       └── index.ts
│
├── docs/
├── packages/
├── package.json
└── README.md
```

---

# 📚 Documentation

Project documentation is located in:

```
docs/
```

| File | Purpose |
|------|----------|
| 00-project-tree.md | Project folder structure |
| 01-project-context.md | Vision and goals |
| 02-architecture.md | Architecture documentation |
| 03-development-log.md | Development history |
| 04-next-milestone.md | Current milestone |
| 05-decisions.md | Architecture decisions |
| 06-roadmap.md | Overall roadmap |
| 07-session-context.md | Current development context |
| 08-ai-context.md | AI continuation context |

---

# 🚀 Current Development Status

## Current Phase

**Phase 6 – Search Engine (Debugging & Completion)**

### Completed

- ✅ Project setup
- ✅ React + Vite
- ✅ Tauri Desktop
- ✅ Express backend
- ✅ Health API
- ✅ Recursive scanner
- ✅ Ignore rules
- ✅ Scan API
- ✅ Explorer
- ✅ File Viewer
- ✅ Project Index
- ✅ Project Statistics
- ✅ File Reader API
- ✅ Search API
- ✅ Search UI

### In Progress

- 🟡 Shared ProjectIndex debugging
- 🟡 Search synchronization
- 🟡 Explorer auto-expansion improvements

---

# 🗺 Development Roadmap

## ✅ Phase 1

- Project setup
- Architecture
- React
- Tauri
- Express backend

---

## ✅ Phase 2

- Recursive scanner
- Ignore rules
- Scan API

---

## ✅ Phase 3

- Project Explorer
- Recursive tree rendering

---

## ✅ Phase 4

- File Viewer
- IDE Layout

---

## ✅ Phase 5

- Project Indexing
- Project Statistics

---

## 🟡 Phase 6

- Search
- Search UI
- Explorer synchronization

---

## ⬜ Phase 7

AI Context Builder

- Read project files
- Chunk source code
- Dependency graph
- Metadata extraction

---

## ⬜ Phase 8

Embeddings

- Semantic search
- Vector database

---

## ⬜ Phase 9

LLM Integration

- Project-aware AI chat
- Code explanation
- Code generation

---

# 📡 API Reference

## Health Check

```
GET /health
```

---

## Scan Project

```
POST /scan
```

Request

```json
{
  "path": "D:\\Projects\\Todo-App"
}
```

---

## Read File

```
POST /file
```

Request

```json
{
  "path": "D:\\Projects\\Todo-App\\src\\App.tsx"
}
```

---

## Index Project

```
POST /index
```

Request

```json
{
  "path": "D:\\Projects\\Todo-App"
}
```

---

## Search

```
POST /search
```

Request

```json
{
  "query": "App"
}
```

---

# 🧹 Coding Principles

This project follows:

- Clean Architecture
- Separation of Concerns
- Single Responsibility Principle
- Modular Services
- Reusable Components
- Strong TypeScript typing
- Incremental development

The backend contains business logic.

The frontend remains focused on presentation.

---

# 🎓 Learning Objectives

This project is also a learning journey covering:

- React
- TypeScript
- Node.js
- Express
- Tauri
- File System APIs
- Recursive algorithms
- Project indexing
- Search architecture
- AI Context Engineering
- Tree-sitter
- SQLite
- Prompt Engineering
- Local AI applications

---

# 🤝 Development Workflow

Each feature follows the same workflow:

1. Understand the problem
2. Design the architecture
3. Plan the data flow
4. Implement incrementally
5. Test thoroughly
6. Review the implementation
7. Update documentation

---

# 🚀 Future Vision

The long-term vision is to build a local AI development assistant capable of:

- Understanding entire repositories
- Maintaining project memory
- Building AI-ready context automatically
- Continuing previous development sessions
- Providing intelligent, project-aware assistance

---

# 📌 Current Version

```
v0.3.0-alpha
```

---

# 📄 License

This project is currently intended for learning and personal development.

Future versions may be released as open source.

---

# 👨‍💻 Author

**Jack**

Building a Personal AI Code Assistant to understand software projects, automate project context generation, and create a powerful local AI development environment.