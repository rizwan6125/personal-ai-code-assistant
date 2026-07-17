# Development Log

## 2026-07-16

### Completed

- Project initialized.
- React desktop app created.
- Express backend created.
- Health API.
- Recursive scanner.
- Ignore rules.
- POST /scan API.

### Problems Solved

- npm workspace issue.
- tsx not found.
- PowerShell execution policy.
- Node 24 compatibility.

### Lessons Learned

- fs vs path
- Recursion
- Express routing
- Clean architecture



## 2026-07-17

# Phase 4 – File Explorer UI

### Completed

- Built recursive Explorer component.
- Built recursive ExplorerNode component.
- Added expand/collapse folders.
- Added folder/file icons.
- Sorted tree (Directories first, Files second).
- Implemented file selection.
- Connected Explorer with File Viewer.
- Added selected file highlight (VS Code style).
- Created IDE layout (Explorer + Editor).
- Added application status bar.
- Improved overall Explorer styling.

### Problems Solved

- Recursive rendering.
- Folder expansion state.
- File selection synchronization.
- Folder-first sorting.
- Explorer rendering performance.

### Lessons Learned

- Recursive React components.
- Component composition.
- Controlled vs uncontrolled state.
- Recursive UI rendering.

---

# Phase 5 – Project Indexing

### Completed

- Designed IndexedFile model.
- Built ProjectIndex class.
- Added primary index (Absolute Path).
- Added secondary Name index.
- Added secondary Extension index.
- Built recursive project indexer.
- Generated project statistics.
- Created shared Project Store.
- Added POST /index API.
- Connected indexing with scanner.

### Problems Solved

- Fast file lookup.
- Duplicate filename handling.
- Extension-based lookup.
- Shared singleton index.

### Lessons Learned

- HashMap indexing.
- Multiple indexes.
- Singleton pattern.
- Recursive indexing.

---

# Phase 6 – Search Engine

### Completed

- Designed SearchResult model.
- Built search service.
- Added POST /search API.
- Connected frontend search service.
- Built SearchBar component.
- Built SearchResults component.
- Connected search with App.
- Open file directly from search results.
- Integrated Search → Editor workflow.

### Explorer Improvements

- Refactored Explorer expansion state.
- Centralized expanded folders.
- Auto-highlight selected file.
- Auto-expand parent folders.
- Added auto-scroll for selected file.
- Switched expansion tracking to relativePath.
- Added open/closed folder icons.
- Improved Explorer architecture.

### Scanner Improvements

- Standardized project path handling.
- Normalized relative paths.
- Improved folder/file sorting.
- Prepared scanner for cross-platform support.

### Problems Solved

- Explorer state management.
- Search and Editor synchronization.
- File highlighting.
- Folder expansion logic.
- Cross-platform path consistency.

### Lessons Learned

- Controlled tree components.
- Shared state management.
- Search architecture.
- Cross-platform path normalization.
- IDE navigation patterns.

---

# Current Issue

### Investigating

- Search results not appearing.
- ProjectIndex size remains 0.
- Search API receives an empty index.
- Verifying Project Store and shared ProjectIndex instance.
- Investigating search indexing workflow.



## Current Progress

✅ Phase 1 – Project Setup

✅ Phase 2 – Backend Foundation

✅ Phase 3 – Recursive Scanner

✅ Phase 4 – Explorer UI

✅ Phase 4.5 – IDE Layout

✅ Phase 5 – Project Indexing

🟡 Phase 6 – Search Engine (In Progress)

⬜ Phase 7 – AI Context Builder

⬜ Phase 8 – Embeddings

⬜ Phase 9 – LLM Integration

⬜ Phase 10 – AI Assistant