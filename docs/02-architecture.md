# Architecture

## Overview

The Personal AI Code Assistant follows a modular, layered architecture that separates the user interface, workspace management, backend services, code intelligence, and AI pipeline.

The system is designed so that each layer has a single responsibility and can evolve independently without affecting the rest of the application.

---

# High-Level Architecture

```text
                         Personal AI Code Assistant

┌──────────────────────────────────────────────────────────────┐
│                     React + Tauri Desktop                    │
│                                                              │
│  Explorer                                                    │
│  Monaco Editor                                               │
│  Search                                                      │
│  Quick Open                                                  │
│  Command Palette                                             │
│  Bottom Panel                                                │
│  Diagnostics                                                 │
│  AI Panel                                                    │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                 Workspace & Editor Services                  │
│                                                              │
│ Workspace Manager                                            │
│ Workspace Tree Service                                       │
│ Navigation Service                                           │
│ Language Service Manager                                     │
│ File Synchronisation                                         │
│ Diagnostics                                                  │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                      REST API Layer                          │
│                                                              │
│ Scan API                                                     │
│ Index API                                                    │
│ Search API                                                   │
│ File API                                                     │
│ Retrieval API                                                │
│ Assistant API                                                │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                     Express Backend                          │
│                                                              │
│ Routes                                                       │
│ Application Services                                         │
│ Project Store                                                │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                    Core Backend Services                     │
│                                                              │
│ Scanner                                                      │
│ File Index                                                   │
│ Search                                                       │
│ Repository Summary                                           │
│ Import Graph                                                 │
│ Symbol Graph                                                 │
│ Language Service                                             │
│ File Watcher                                                 │
│ Retrieval                                                    │
│ Chat                                                         │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                      AI Pipeline                             │
│                                                              │
│ Query Analyzer                                               │
│ Keyword Retrieval                                            │
│ Context Builder                                              │
│ Prompt Builder                                               │
│ LLM Client                                                   │
│ Provider Factory                                             │
└──────────────────────────────────────────────────────────────┘
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
           Ollama Provider         OpenAI Provider
```

---

# Frontend Architecture

The frontend is organised around reusable components supported by custom React hooks.

```text
App
│
├── Theme Provider
│
├── Workspace
│     ├── WorkspaceManager
│     ├── WorkspaceTreeService
│     └── Workspace Hooks
│
├── Editor
│     ├── Monaco
│     ├── Navigation
│     ├── Diagnostics
│     └── Language Service
│
├── Search
│
├── Explorer
│
├── AI Panel
│
├── Bottom Panel
│
├── Quick Open
│
└── Command Palette
```

Business logic is extracted into reusable hooks while UI components remain focused on presentation.

---

# Workspace Architecture

Workspace state is centralised instead of being managed independently by components.

```text
Workspace Manager
        │
        ▼
Workspace Tree Service
        │
        ▼
React Components
        │
        ▼
Explorer
Editor
Quick Open
Search
```

This provides a single source of truth for the project tree.

---

# Live Workspace Synchronisation

The application supports real-time workspace updates.

```text
File System

        │

        ▼

File Watcher

        │

        ▼

Workspace Event

        │

        ▼

File Sync Service

        │

        ▼

Workspace Services

        │

        ▼

Explorer Updates
```

This architecture prepares the application for live updates without requiring full project rescans.

---

# Code Intelligence Architecture

TypeScript analysis is separated from AI functionality.

```text
Project

      │

      ▼

Program Builder

      │

      ▼

Language Service

      │

      ▼

Import Graph

      │

      ▼

Symbol Graph

      │

      ▼

Navigation

Go To Definition

Diagnostics
```

This layer powers IDE functionality independently from AI.

---

# AI Pipeline

```text
Developer Question

        │

        ▼

Query Analyzer

        │

        ▼

Keyword Retrieval

        │

        ▼

Relevant Files

        │

        ▼

Context Builder

        │

        ▼

Repository Context

        │

        ▼

Prompt Builder

        │

        ▼

Chat Service

        │

        ▼

LLM Client

        │

 ┌──────┴──────────┐

 ▼                 ▼

Ollama         OpenAI
```

The retrieval system and language model remain independent to allow additional providers in the future.

---

# Backend Layers

```text
HTTP Routes

      │

      ▼

Application Services

      │

      ▼

Repository Services

      │

      ▼

Code Intelligence

      │

      ▼

AI Services

      │

      ▼

Provider Layer
```

Each layer owns a single responsibility.

---

# Shared Models

All shared domain models live inside:

```text
packages/shared
```

Examples include:

- FileNode
- SearchResult
- RetrievalResult
- AIContext
- Diagnostics
- DefinitionLocation
- Workspace Events
- Language Service models

Both frontend and backend import these models exclusively from:

```ts
@personal-ai/shared
```

No duplicate shared models exist.

---

# Design Principles

## Frontend

- Component composition
- Custom React hooks
- Centralised workspace state
- Reusable services
- Type-safe APIs
- Modular feature development

---

## Backend

- Layered architecture
- Dependency Injection
- Provider pattern
- Repository-first design
- Code intelligence separated from AI
- Testable services

---

# Current Architecture Status

## Backend

✅ Recursive Scanner

✅ File Index

✅ Repository Summary

✅ Search Engine

✅ Retrieval Pipeline

✅ Context Builder

✅ Prompt Builder

✅ Chat Service

✅ LLM Provider Factory

✅ Assistant API

✅ File Watcher

✅ TypeScript Program Builder

✅ Language Service

✅ Import Graph

✅ Symbol Graph

---

## Frontend

✅ Explorer

✅ Monaco Editor

✅ Multi-tab Editor

✅ Breadcrumb Navigation

✅ Search

✅ Quick Open

✅ Command Palette

✅ Bottom Panel

✅ Diagnostics

✅ Go To Definition

✅ Theme System

✅ AI Panel

✅ Workspace Services

🚧 Live Workspace Synchronisation

---

# Planned Extensions

The architecture is designed to support future modules without major refactoring.

Planned additions include:

- Git Integration
- Embedded Terminal
- Persistent AI Conversations
- SQLite Project Database
- Tree-sitter Parser
- Semantic Vector Database
- Plugin System
- Workspace Memory
- Multi-root Workspaces
- Multi-agent AI Workflows