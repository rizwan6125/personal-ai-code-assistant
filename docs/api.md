# REST API Documentation

This document describes the REST API exposed by the Personal AI Code Assistant backend.

The desktop application communicates exclusively with these endpoints. All business logic remains inside the backend, while the frontend is responsible only for presentation and user interaction.

---

# Base URL

During development:

```text
http://localhost:3001
```

---

# Response Format

All endpoints return JSON unless otherwise stated.

Typical success response:

```json
{
  "success": true,
  "data": {}
}
```

Typical error response:

```json
{
  "success": false,
  "error": "Error message"
}
```

---

# Endpoints

## Health Check

Checks whether the backend server is running.

### Endpoint

```http
GET /health
```

### Response

```json
{
  "status": "ok"
}
```

### Purpose

- Verify backend availability
- Health monitoring
- Development testing

---

## Scan Project

Recursively scans a project directory and builds the project tree.

### Endpoint

```http
POST /scan
```

### Request

```json
{
  "path": "D:\\Projects\\MyApp"
}
```

### Response

```ts
FileNode
```

### Purpose

- Build Explorer tree
- Discover folders and files
- Apply ignore rules
- Create project hierarchy

---

## Build Project Index

Indexes the scanned project for fast searching and retrieval.

### Endpoint

```http
POST /index
```

### Request

```json
{
  "path": "D:\\Projects\\MyApp"
}
```

### Response

```json
{
  "indexedFiles": 142,
  "statistics": {
    "files": 142,
    "folders": 28,
    "extensions": 9
  }
}
```

### Purpose

- Build FileIndex
- Generate project statistics
- Prepare retrieval pipeline
- Enable fast searching

---

## Search Files

Searches indexed project files.

### Endpoint

```http
POST /search
```

### Request

```json
{
  "query": "authentication"
}
```

### Response

```ts
SearchResult[]
```

### Purpose

- Filename search
- Partial filename search
- Explorer navigation
- Search panel

---

## Read File

Returns the contents of a project file.

### Endpoint

```http
POST /file
```

### Request

```json
{
  "path": "D:\\Projects\\MyApp\\src\\App.tsx"
}
```

### Response

```json
{
  "content": "...file contents..."
}
```

### Purpose

- File viewer
- Monaco editor
- AI context generation

---

## Repository Retrieval

Retrieves repository context for an AI request.

### Endpoint

```http
POST /retrieval
```

### Request

```json
{
  "question": "Where is authentication implemented?"
}
```

### Response

```ts
RetrievalResult
```

### Purpose

- Analyse developer questions
- Extract keywords
- Retrieve relevant files
- Build repository-aware context
- Generate retrieval statistics

---

## AI Assistant

Sends a repository-aware request to the configured AI provider.

### Endpoint

```http
POST /assistant
```

### Request

```json
{
  "message": "Review the authentication architecture.",
  "projectPath": "D:\\Projects\\MyApp"
}
```

### Response

```json
{
  "response": "...AI response..."
}
```

### Purpose

- Repository-aware AI conversations
- Code review
- Code explanation
- Architecture analysis
- AI editing workflow

---

# Current API Flow

```text
Desktop

        │

        ▼

REST API

        │

        ▼

Express Backend

        │

 ┌──────┼─────────────┐

 ▼      ▼             ▼

Scanner Retrieval Assistant

        │

        ▼

LLM Provider

        │

        ▼

Ollama / OpenAI
```

---

# Shared Models

The API uses shared TypeScript models located in:

```text
packages/shared
```

Common models include:

- FileNode
- IndexedFile
- SearchResult
- ProjectStats
- AIContext
- RetrievalResult
- RetrievalStatistics

These models are imported exclusively from:

```ts
import type { ... } from "@personal-ai/shared";
```

No duplicate models should exist in the frontend or backend.

---

# Error Handling

Common HTTP status codes:

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Invalid request |
| 404 | Resource not found |
| 500 | Internal server error |

---

# Planned Endpoints

The following APIs are planned for future releases.

| Endpoint | Purpose |
|----------|---------|
| `POST /semantic-search` | Semantic repository search |
| `POST /embeddings` | Generate vector embeddings |
| `GET /providers` | Available AI providers |
| `GET /chat/history` | Conversation history |
| `POST /workspace/save` | Persist workspace state |
| `POST /workspace/load` | Restore workspace state |

---

# API Design Principles

The backend API follows these principles:

- RESTful design
- Strong TypeScript typing
- Shared domain models
- Clear separation of concerns
- Provider-independent AI integration
- Repository-aware request processing
- Modular service architecture

Future APIs should follow the same conventions to maintain consistency across the project.