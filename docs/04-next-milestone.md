# Next Milestone

## Current Phase

**Phase 13 – Advanced IDE Features**

---

# Current Goal

Transform the application from a functional AI code assistant into a modern AI-powered IDE by improving developer productivity, navigation, and workflow.

The backend architecture is considered feature-complete for the current scope. Development now focuses on frontend IDE capabilities and user experience.

---

# Remaining Tasks

## 1. Command Palette 2.0 (Highest Priority)

### Goal

Upgrade the initial Command Palette into a VS Code / Cursor style command system.

### Planned Features

- Keyboard navigation (↑ ↓)
- Execute command with Enter
- Close with Escape
- Fuzzy search
- Recently used commands
- Command categories
- Better filtering
- Command icons
- Keyboard shortcut display

### Definition of Done

The Command Palette allows users to execute application commands entirely from the keyboard with fast searching and navigation.

---

## 2. Quick Open (Ctrl + P)

### Goal

Open any project file instantly without using the Explorer.

### Planned Features

- Search every indexed file
- Fuzzy filename search
- Keyboard navigation
- Open file with Enter
- Automatic editor focus
- Recently opened files

### Definition of Done

Users can open any project file using Ctrl + P within a few keystrokes.

---

## 3. AI Conversation System

### Goal

Improve the AI experience by supporting persistent conversations.

### Planned Features

- Conversation history
- Conversation list
- Continue previous sessions
- Streaming responses
- Conversation titles
- Context reuse
- Message persistence

### Definition of Done

Developers can continue previous AI conversations without losing project context.

---

## 4. Git Integration

### Goal

Integrate Git directly into the IDE.

### Planned Features

- Repository detection
- Current branch display
- Commit changes
- Push
- Pull
- Branch switching
- File diff viewer
- Git status indicators

### Definition of Done

Basic Git workflows can be completed without leaving the application.

---

## 5. Integrated Terminal

### Goal

Provide an embedded development terminal.

### Planned Features

- Embedded terminal
- Multiple terminals
- Working directory synchronization
- Theme support
- Command history

### Definition of Done

Developers can execute project commands directly inside the application.

---

## 6. Problems & Diagnostics

### Goal

Provide IDE diagnostics similar to VS Code.

### Planned Features

- TypeScript errors
- Build errors
- Lint warnings
- File diagnostics
- Click-to-navigate errors

### Definition of Done

Developers can identify and navigate project issues directly from the IDE.

---

# Current Architecture Status

## Backend

### Completed

- Dependency Injection architecture
- Assistant API
- Chat Service
- Context Service
- Retrieval Service
- Semantic Retrieval foundation
- Prompt Builder
- Provider Factory
- Ollama integration
- OpenAI-ready architecture
- Integration testing

Backend development is considered stable and ready for feature expansion.

---

## Frontend

### Completed

### Workspace

- Explorer
- Search
- Multi-tab editor
- Breadcrumb navigation
- Theme system
- Status bar

### AI

- AI editing panel
- AI request pipeline
- Preview workflow

### Architecture

- Modular App components
- Custom React hooks
- Command system
- Global keyboard shortcuts
- Confirm dialog
- Reusable layout components

---

# Definition of Done

The next milestone will be considered complete when:

- Command Palette behaves like VS Code.
- Quick Open is fully functional.
- AI conversations are persistent.
- Git integration supports common workflows.
- Integrated terminal is operational.
- Problems panel displays diagnostics.
- Overall IDE workflow feels comparable to modern AI-powered editors.

---

# Future Milestones

## Phase 14 – Intelligent Development Environment

Focus areas:

- AI code review
- AI refactoring
- AI explanation
- AI test generation
- AI documentation generation
- Workspace intelligence
- Project memory

---

## Phase 15 – Production Ready

Focus areas:

- Plugin architecture
- Workspace persistence
- SQLite integration
- Tree-sitter integration
- Vector database
- Performance optimisation
- Logging
- Diagnostics
- Installer generation
- Packaging
- Documentation
- Public release preparation

---

# Immediate Next Task

**Implement Command Palette 2.0**

Development order:

1. Keyboard navigation
2. Enter to execute
3. Escape handling
4. Fuzzy search
5. Recent commands
6. Command categories

This feature will become the foundation for many future IDE capabilities, including Quick Open, Git commands, workspace actions, and AI commands.