# Architecture Decisions

---

# Decision 001

## Use Node.js Backend Instead of Rust

### Reason

- Better TypeScript ecosystem.
- Better AI SDK support.
- Better Tree-sitter ecosystem.
- Better SQLite ecosystem.
- Faster development iteration.
- Shared language across frontend and backend.

### Status

✅ Accepted

---

# Decision 002

## Use Recursive FileNode Tree

### Reason

- Directly renders in React.
- Simple recursive UI.
- Easier indexing.
- Easier searching.
- Easier navigation.

### Status

✅ Accepted

---

# Decision 003

## Use npm Workspace Monorepo

### Reason

- Shared TypeScript models.
- Shared interfaces.
- Consistent type definitions.
- Easier project maintenance.
- Independent package builds.

### Status

✅ Accepted

---

# Decision 004

## Use Shared Domain Models

### Reason

Instead of duplicating interfaces between frontend and backend, all shared models are placed inside `packages/shared`.

Benefits:

- Single source of truth.
- Type safety.
- Better maintainability.
- Cleaner imports.
- Easier future API evolution.

### Status

✅ Accepted

---

# Decision 005

## Adopt Layered Backend Architecture

### Reason

Separate HTTP routing from business logic.

Architecture:

```text
Routes
    ↓
Services
    ↓
Retrieval
    ↓
LLM
```

Benefits:

- Better testing.
- Separation of concerns.
- Easier maintenance.
- Reusable services.

### Status

✅ Accepted

---

# Decision 006

## Use Dependency Injection

### Reason

Backend services should not create their own dependencies.

Dependencies are injected during application startup.

Benefits:

- Loose coupling.
- Easier testing.
- Better extensibility.
- Easier provider replacement.

### Status

✅ Accepted

---

# Decision 007

## Abstract AI Providers Behind a Common Interface

### Reason

The application should support multiple LLM providers without changing application logic.

Current providers:

- Ollama
- OpenAI (architecture ready)

Future providers:

- LM Studio
- Claude
- Gemini
- OpenRouter

Benefits:

- Provider independence.
- Easy provider switching.
- Cleaner architecture.
- Future-proof design.

### Status

✅ Accepted

---

# Decision 008

## Separate Retrieval From LLM Logic

### Reason

Retrieval and AI generation are independent responsibilities.

Architecture:

```text
User Question
      │
      ▼
Retrieval
      │
      ▼
Context Builder
      │
      ▼
Prompt Builder
      │
      ▼
LLM Provider
```

Benefits:

- Easier testing.
- Reusable retrieval.
- Better scalability.
- Future semantic retrieval support.

### Status

✅ Accepted

---

# Decision 009

## Use Custom React Hooks For Business Logic

### Reason

UI components should remain focused on rendering.

Business logic is extracted into reusable hooks.

Current hooks include:

- useWorkspace
- useEditor
- useSearch
- useFileActions
- useGlobalShortcuts
- useCommandPalette
- useAppCommands
- useEdit

Benefits:

- Smaller components.
- Better code reuse.
- Easier testing.
- Cleaner architecture.

### Status

✅ Accepted

---

# Decision 010

## Component-Based Frontend Architecture

### Reason

Large UI sections should become reusable components.

Current App composition:

```text
App
├── AppHeader
├── AppToolbar
├── SearchPanel
├── IDELayout
├── StatusBar
├── ConfirmDialog
└── CommandPalette
```

Benefits:

- Improved readability.
- Better separation of concerns.
- Easier maintenance.
- Independent component development.

### Status

✅ Accepted

---

# Decision 011

## Theme System Using React Context

### Reason

Theme state should be globally available.

Benefits:

- Light/Dark mode.
- Consistent styling.
- Centralised theme management.
- Easy future custom themes.

### Status

✅ Accepted

---

# Decision 012

## Command-Based IDE Actions

### Reason

IDE actions should be represented as reusable commands rather than tightly coupled button handlers.

Examples:

- Save File
- Scan Project
- Toggle Theme
- Close Tab
- AI Review
- AI Refactor

Benefits:

- Reusable Command Palette.
- Keyboard shortcuts.
- Future Quick Open integration.
- Extensible IDE architecture.

### Status

✅ Accepted

---

# Decision 013

## Prioritize User-Facing Features Over Architectural Perfection

### Reason

The application's architecture has reached a stable foundation.

Future development should prioritize delivering valuable IDE functionality instead of pursuing additional architectural refinements with limited user impact.

When architectural work is required, it should directly support upcoming features.

Examples:

- AI Review
- AI Refactoring
- Git Integration
- Integrated Terminal
- AI Conversations
- Problems Panel

Benefits:

- Faster feature delivery.
- Better development focus.
- Reduced engineering overhead.
- Earlier usable releases.

### Status

✅ Accepted

---

# Decision 014

## Use Workspace Services as the Single Source of Truth

### Reason

Workspace state should not be stored independently inside React components.

Instead, a centralized service manages the workspace tree while React subscribes to updates.

Current services:

- WorkspaceManager
- WorkspaceTreeService

Benefits:

- Centralized workspace state.
- Easier synchronization.
- Reduced prop drilling.
- Better support for real-time updates.
- Foundation for multi-window support.

### Status

✅ Accepted

---

# Decision 015

## Use Event-Driven Workspace Synchronization

### Reason

The frontend should react to filesystem events instead of repeatedly rescanning the entire project.

Architecture:

```text
File Watcher

↓

Workspace Event

↓

Event Hub

↓

Server-Sent Events (SSE)

↓

FileSyncService

↓

Workspace Hooks

↓

Explorer / Editor
```

Benefits:

- Real-time updates.
- Lower network usage.
- Decoupled architecture.
- Better scalability.

### Status

✅ Accepted

---

# Decision 016

## Separate Editor Synchronization from Explorer Synchronization

### Reason

Open editors and the workspace tree have different responsibilities.

Editor synchronization updates file contents.

Explorer synchronization updates the workspace structure.

Benefits:

- Independent update pipelines.
- Simpler debugging.
- Reduced coupling.
- Easier future maintenance.

### Status

✅ Accepted

---

# Decision 017

## Use Immutable Workspace Tree Mutations

### Reason

The workspace tree should never be modified in place.

Every filesystem event produces a new immutable tree.

Current mutation operations:

- insertNode()
- removeNode() (planned)
- renameNode() (planned)
- moveNode() (planned)

Benefits:

- Predictable React rendering.
- Easier debugging.
- Undo/Redo ready.
- Time-travel debugging support.

### Status

✅ Accepted

---

# Decision 018

## Normalize Relative Paths Across the Entire Application

### Reason

Different operating systems use different path separators.

All internal application logic should use normalized relative paths with forward slashes.

Example:

```text
apps/desktop/src/App.tsx
```

instead of

```text
apps\desktop\src\App.tsx
```

Absolute paths remain platform-specific.

Benefits:

- Cross-platform compatibility.
- Simpler comparisons.
- Consistent tree traversal.
- Reliable navigation.

### Status

✅ Accepted

---

# Decision 019

## Use Server-Sent Events Instead of Polling

### Reason

The backend pushes workspace updates only when changes occur.

Architecture:

```text
Filesystem

↓

Chokidar

↓

Workspace Event

↓

Express SSE

↓

Frontend
```

Benefits:

- Near real-time synchronization.
- Lower CPU usage.
- Lower network traffic.
- Simpler than WebSockets for one-way communication.

### Status

✅ Accepted

---

# Decision 020

## Defer Incremental Explorer Synchronization Until After Version 1

### Reason

Although the infrastructure for incremental workspace synchronization is largely complete, the remaining edge cases require disproportionate development time compared to their impact on Version 1 usability.

Version 1 should prioritize delivering a stable AI-powered IDE with strong editing, navigation, and AI capabilities.

Incremental Explorer updates will be completed in a future maintenance milestone.

Benefits:

- Faster Version 1 delivery.
- Focus on high-value features.
- Reduced release risk.
- Better prioritization of development effort.

### Status

✅ Accepted