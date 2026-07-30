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

## Stop Major Refactoring After Phase 16

### Reason

The application architecture is now mature.

Further refactoring would provide limited value compared to implementing new IDE functionality.

Future effort should focus on:

- Command Palette 2.0
- Quick Open
- AI Conversations
- Git Integration
- Integrated Terminal
- Problems Panel

### Status

✅ Accepted