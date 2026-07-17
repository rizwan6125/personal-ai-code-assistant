# Next Milestone

## Current Phase

Phase 6 – Search Engine (Debugging & Completion)

---

## Current Goal

Complete the project indexing and search pipeline so that users can instantly locate and open any file within the project.

---

## Remaining Tasks

### 1. Fix Project Indexing
- Verify shared ProjectIndex instance.
- Fix projectStore usage.
- Ensure `/index` populates the shared index.
- Verify index size after scanning.
- Confirm `/search` reads the populated index.

### 2. Complete Search Workflow
- Fix search results if index is empty.
- Verify search by filename.
- Verify search by partial filename.
- Improve search ranking.
- Handle empty search queries.

### 3. Explorer Integration
- Auto-expand parent folders when opening a search result.
- Auto-scroll selected file into view.
- Keep Explorer selection synchronized.
- Preserve folder expansion state.

### 4. Code Cleanup
- Standardize all imports to lowercase `services/indexing`.
- Remove unused code.
- Improve comments.
- Refactor duplicated logic.

---

## Definition of Done

- Project indexes successfully.
- Search returns matching files.
- Clicking a search result:
  - opens the file,
  - highlights it,
  - expands all parent folders,
  - automatically scrolls it into view.
- Search remains synchronized with the Explorer and File Viewer.

---

# Upcoming Milestone

## Phase 7 – AI Context Builder

### Goal

Build the project's AI context engine that prepares repository information for LLMs.

### Planned Features

- Read file contents.
- Chunk large files.
- Extract metadata.
- Ignore binary files.
- Generate project context.
- Build dependency graph.
- Prepare prompt context for AI.
- Cache generated context.

### Definition of Done

The application can generate a structured AI-ready context from an entire project, which will later be used by the AI assistant for code understanding and code generation.