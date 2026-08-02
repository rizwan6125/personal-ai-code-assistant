# Installation Guide

This guide explains how to set up the **Personal AI Code Assistant** for local development.

---

# System Requirements

## Operating System

Supported platforms:

- Windows 10 / 11 ✅
- Linux (planned testing)
- macOS (planned testing)

---

# Required Software

| Software | Version |
|----------|----------|
| Node.js | 20+ |
| npm | 10+ |
| Git | Latest |
| Rust | Latest Stable |
| Visual Studio Build Tools | Windows only |
| WebView2 Runtime | Windows |
| Tauri CLI | Latest |
| Ollama *(optional)* | Latest |

---

# Clone Repository

```bash
git clone <repository-url>

cd personal-ai-code-assistant
```

---

# Install Dependencies

Install every workspace dependency.

```bash
npm install
```

This installs:

- Desktop application
- Express backend
- Shared package
- Development dependencies

---

# Install Rust

Tauri requires Rust.

Download:

https://rustup.rs

Verify:

```bash
rustc --version
```

---

# Install Tauri CLI

```bash
npm install -g @tauri-apps/cli
```

Verify:

```bash
tauri --version
```

---

# Install Ollama (Optional)

Download:

https://ollama.com

Pull a model:

```bash
ollama pull deepseek-coder:latest
```

Start Ollama:

```bash
ollama serve
```

Verify:

```
http://localhost:11434
```

---

# Configure Environment

Create:

```
server/.env
```

Example:

```env
# Server

PORT=3001

FRONTEND_URL=http://localhost:5173

# LLM

LLM_PROVIDER=ollama

LLM_MODEL=deepseek-coder:latest

LLM_BASE_URL=http://localhost:11434

LLM_TIMEOUT=30000

# OpenAI

LLM_API_KEY=your_openai_api_key
```

---

# Build Shared Package

The shared package must be built before starting the application.

```bash
npm run build --workspace packages/shared
```

---

# Running the Project

Open two terminals.

---

## Terminal 1

Backend

```bash
npm run dev --workspace server
```

Expected output:

```
Server running on port 3001
```

---

## Terminal 2

Desktop Application

```bash
npm run tauri dev --workspace apps/desktop
```

---

# What Happens During Startup

## Backend

The backend starts:

- Express server
- Assistant API
- Retrieval services
- Search services
- File services

The file watcher starts automatically after a project is scanned.

---

## Desktop

The desktop application starts:

- React
- Monaco Editor
- Theme System
- Workspace Manager
- Navigation Service
- File Synchronisation Service

No project is scanned until a workspace is selected.

---

# First Project Scan

After the application opens:

1. Select a project folder.
2. Click **Scan**.

The backend will:

- Scan the workspace
- Build the File Index
- Build Repository Summary
- Build TypeScript Program
- Build Import Graph
- Build Symbol Graph
- Build Language Service
- Generate AI embeddings
- Start the File Watcher

After completion, the workspace becomes available for:

- Explorer
- Search
- AI
- Diagnostics
- Go To Definition
- Live File Synchronisation

---

# Supported AI Providers

## Local

Ollama

```env
LLM_PROVIDER=ollama
```

---

## Cloud

OpenAI

```env
LLM_PROVIDER=openai
```

```env
LLM_API_KEY=YOUR_API_KEY
```

The provider can be changed without modifying application code.

---

# Development Workflow

Open two terminals.

### Terminal 1

Backend

```bash
npm run dev --workspace server
```

### Terminal 2

Desktop

```bash
npm run tauri dev --workspace apps/desktop
```

Whenever shared models change:

```bash
npm run build --workspace packages/shared
```

---

# Verify Installation

The following should work successfully:

✅ Backend starts

✅ Desktop launches

✅ Project scanning

✅ Explorer

✅ Search

✅ Monaco Editor

✅ AI Panel

✅ Command Palette

✅ Quick Open

✅ Diagnostics

✅ Go To Definition

✅ Ollama/OpenAI connection

---

# Troubleshooting

## Backend won't start

Check:

- Node.js version
- `.env`
- Port 3001
- Shared package built

---

## Desktop won't start

Verify:

- Rust installed
- Tauri CLI installed
- WebView2 Runtime
- Visual Studio Build Tools

---

## Shared package errors

Rebuild:

```bash
npm run build --workspace packages/shared
```

---

## AI not responding

Verify:

For Ollama

```bash
ollama serve
```

For OpenAI

Verify:

```
LLM_API_KEY
```

---

## Project Scan fails

Check:

- Project path exists
- Read permissions
- Backend running

---

## File updates not appearing

Verify:

- Backend is running
- File Watcher started after scanning
- Workspace was scanned successfully

---

# Next Reading

Recommended documentation:

- `development.md`
- `api.md`
- `02-architecture.md`
- `06-roadmap.md`
- `07-session-context.md`

These documents explain the internal architecture and development workflow in greater detail.