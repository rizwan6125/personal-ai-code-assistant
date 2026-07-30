# Architecture

## High-Level Architecture

```text
                         Personal AI Code Assistant

┌─────────────────────────────────────────────────────────────┐
│                     React + Tauri Desktop                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  App                                                        │
│   ├── AppHeader                                             │
│   ├── AppToolbar                                            │
│   ├── SearchPanel                                           │
│   ├── IDELayout                                              │
│   │     ├── Explorer                                         │
│   │     ├── Editor Workspace                                 │
│   │     └── AI Panel                                         │
│   ├── StatusBar                                              │
│   ├── ConfirmDialog                                          │
│   └── CommandPalette                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP REST API
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Express Backend                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Assistant Router                                            │
│ Scan Router                                                 │
│ File Router                                                 │
│ Search Router                                               │
│ Retrieval Router                                            │
│ Health Router                                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Service Layer                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Scanner Service                                             │
│ File Service                                                │
│ Search Service                                              │
│ Context Service                                             │
│ Retrieval Service                                           │
│ Chat Service                                                │
│ LLM Client                                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 Retrieval & AI Pipeline                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Keyword Retriever                                           │
│ Semantic Retriever                                          │
│ Context Builder                                             │
│ Prompt Builder                                              │
│ LLM Provider                                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                   Ollama / OpenAI Provider
```

---

# Frontend Architecture

The frontend follows a **component-based architecture** supported by reusable custom hooks.

```text
App
│
├── Theme Provider
│
├── Workspace Hook
├── Editor Hook
├── Search Hook
├── File Actions Hook
├── Global Shortcuts Hook
├── Command Palette Hook
├── App Commands Hook
│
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

The goal is to keep `App.tsx` focused on composition while business logic is encapsulated inside reusable hooks.

---

# Backend Architecture

The backend follows a layered service architecture with dependency injection.

```text
HTTP Request
      │
      ▼
Express Route
      │
      ▼
Application Service
      │
      ▼
Retrieval / Context / Chat
      │
      ▼
LLM Provider
      │
      ▼
Ollama / OpenAI
```

Each layer has a single responsibility, making the backend modular, testable, and easy to extend.

---

# LLM Architecture

```text
User Request
      │
      ▼
Chat Service
      │
      ▼
Context Service
      │
      ▼
Retrieval Service
      │
      ├── Keyword Retrieval
      └── Semantic Retrieval
              │
              ▼
      Context Builder
              │
              ▼
      Prompt Builder
              │
              ▼
      LLM Client
              │
      ┌───────┴────────┐
      ▼                ▼
 Ollama Provider   OpenAI Provider
```

The LLM provider is abstracted behind a provider interface, allowing different AI models to be swapped without changing application logic.

---

# Frontend Design Principles

- Component-driven architecture
- Reusable custom hooks
- Separation of UI and business logic
- Theme-aware components
- Type-safe shared models
- Modular feature development
- Scalable folder structure

---

# Backend Design Principles

- Dependency Injection
- Layered architecture
- Service abstraction
- Provider pattern
- Shared TypeScript models
- Testable services
- Extensible retrieval pipeline

---

# Current Architecture Status

## Completed

### Backend

- ✅ Dependency Injection
- ✅ Service Layer
- ✅ LLM Provider Factory
- ✅ Context Builder
- ✅ Retrieval Pipeline
- ✅ Semantic Retrieval
- ✅ Chat Service
- ✅ Assistant API
- ✅ Integration Tests

### Frontend

- ✅ IDE Layout
- ✅ Theme System
- ✅ Explorer
- ✅ Monaco Editor
- ✅ Multi-tab Editing
- ✅ Breadcrumb Navigation
- ✅ Search Panel
- ✅ AI Panel
- ✅ Command Palette (initial version)
- ✅ Status Bar
- ✅ Confirm Dialog
- ✅ Modular Hooks
- ✅ Component-based architecture

---

# Planned Architecture Extensions

The following architectural modules are planned for future phases:

- Git Service Layer
- Terminal Service
- Diagnostics Engine
- AI Conversation Manager
- Workspace Persistence
- Plugin System
- SQLite Project Database
- Embedding Storage
- Tree-sitter Parser
- Vector Database Integration

These extensions will build on the current modular architecture without requiring major structural changes.