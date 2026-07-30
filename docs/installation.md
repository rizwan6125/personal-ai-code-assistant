# Installation Guide

This guide explains how to set up and run the **Personal AI Code Assistant** on a development machine.

---

# System Requirements

Before installing the project, ensure the following software is available.

## Operating System

Supported platforms:

- Windows 10 / 11
- Linux *(planned testing)*
- macOS *(planned testing)*

---

## Required Software

| Software | Version |
|----------|----------|
| Node.js | 20+ |
| npm | 10+ |
| Git | Latest |
| Rust | Latest stable |
| Visual Studio Build Tools *(Windows)* | Required for Tauri |
| Tauri CLI | Latest |

---

# Clone the Repository

Clone the project from GitHub.

```bash
git clone <repository-url>

cd personal-ai-code-assistant
```

---

# Install Dependencies

Install all workspace dependencies.

```bash
npm install
```

This installs packages for:

- Desktop application
- Backend server
- Shared package

---

# Install Rust

Tauri requires Rust.

Download Rust from:

https://rustup.rs/

Verify the installation:

```bash
rustc --version
```

Example:

```text
rustc 1.xx.x
```

---

# Install Tauri CLI

Install the Tauri CLI globally.

```bash
npm install -g @tauri-apps/cli
```

Verify installation:

```bash
tauri --version
```

---

# Configure the Environment

Create a `.env` file inside the **server** directory.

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

# Local AI Setup (Ollama)

Install Ollama from:

https://ollama.com/

Download your preferred model.

Example:

```bash
ollama pull deepseek-coder:latest
```

Start the Ollama server.

```bash
ollama serve
```

Verify it is running:

```text
http://localhost:11434
```

---

# OpenAI Setup (Optional)

If using OpenAI instead of Ollama:

Update the `.env` file.

```env
LLM_PROVIDER=openai

LLM_API_KEY=your_api_key

LLM_MODEL=gpt-5
```

No local model is required.

---

# Build the Shared Package

Before running the application, build the shared package.

```bash
npm run build --workspace packages/shared
```

---

# Start the Backend

Run the backend server.

```bash
npm run dev --workspace server
```

Expected output:

```text
Server running on port 3001
```

---

# Start the Desktop Application

Open a second terminal.

Run:

```bash
npm run tauri dev --workspace apps/desktop
```

The desktop application should launch automatically.

---

# Verify the Installation

Check that:

- Backend starts successfully
- Desktop window opens
- Project scanning works
- Search works
- AI panel loads
- Ollama connection succeeds

If all of the above work correctly, the installation is complete.

---

# Updating Dependencies

Update all workspace packages.

```bash
npm update
```

Reinstall dependencies if required.

```bash
npm install
```

---

# Troubleshooting

## Node.js Not Found

Verify Node.js is installed.

```bash
node --version
```

---

## Rust Not Found

Verify Rust.

```bash
rustc --version
```

If unavailable, reinstall from:

https://rustup.rs/

---

## Tauri Build Fails

Ensure:

- Rust is installed
- Visual Studio Build Tools are installed (Windows)
- WebView2 Runtime is installed

---

## Ollama Connection Failed

Verify Ollama is running.

```bash
ollama serve
```

Check:

```text
http://localhost:11434
```

---

## Model Not Found

Download the required model.

Example:

```bash
ollama pull deepseek-coder:latest
```

---

## Backend Cannot Start

Check:

- `.env` file exists
- Port 3001 is available
- Node.js version is supported

---

## Frontend Cannot Connect to Backend

Verify:

- Backend is running
- `PORT` matches the frontend configuration
- `FRONTEND_URL` is correct

---

# Recommended Development Workflow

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

Keep both running while developing.

---

# Next Steps

Once the application is running, consider reading:

- `development.md` – Project architecture and coding standards
- `api.md` – Backend REST API
- `02-architecture.md` – System architecture
- `06-roadmap.md` – Development roadmap

These documents provide a deeper understanding of the project and its design principles.