# Next Milestone

## Current Phase

Phase 10 – AI Chat & LLM Integration

---

## Current Goal

Build a repository-aware AI chat system that connects the completed Retrieval Service to multiple Large Language Model (LLM) providers, enabling developers to ask questions about an entire software project through an interactive desktop interface.

---

## Remaining Tasks

### 1. Design LLM Provider Interface

- Create `LLMProvider` interface.
- Define a common chat API.
- Standardize request and response models.
- Support synchronous and streaming responses.
- Prepare provider abstraction for future AI models.

### 2. Build Provider Factory

- Create `LLMProviderFactory`.
- Load providers from environment configuration.
- Support provider switching without code changes.
- Validate provider configuration.

### 3. Implement AI Providers

- OpenAI Provider.
- Ollama Provider.
- LM Studio Provider.
- OpenRouter Provider.
- Prepare architecture for Claude and Gemini.

### 4. Build Prompt Builder

- Combine repository context with the user question.
- Generate repository-aware prompts.
- Apply context budgeting.
- Optimize prompts for different AI providers.
- Preserve relevant code snippets.

### 5. Build Chat Service

- Build chat orchestration service.
- Connect Retrieval Service to the Prompt Builder.
- Send prompts through the selected provider.
- Return AI responses.
- Prepare for streaming support.

### 6. Desktop Chat Interface

- Build AI Chat panel.
- Display conversation history.
- Support streaming responses.
- Connect frontend with backend chat API.
- Display retrieval diagnostics (future enhancement).

### 7. Configuration

- Environment-based provider selection.
- API key management.
- Local model configuration.
- Shared provider settings.
- Provider capability configuration.

---

## Definition of Done

- Provider interface implemented.
- Provider factory selects providers dynamically.
- At least one cloud provider fully functional.
- At least one local provider fully functional.
- Retrieval Service connects to the Prompt Builder.
- Prompt Builder connects to the selected LLM provider.
- Backend returns repository-aware AI responses.
- Desktop application supports interactive AI chat.
- Architecture supports adding future AI providers without modifying existing application logic.

---

---

# Upcoming Milestones

## Phase 11 – Semantic Intelligence

### Goal

Enhance repository understanding by introducing semantic search and vector embeddings, enabling the assistant to retrieve relevant code based on meaning rather than only keywords.

### Planned Features

- Embedding generation.
- OpenAI embedding provider.
- Ollama embedding provider.
- Vector index.
- Semantic search.
- Hybrid retrieval (Keyword + Semantic).
- Similarity ranking.
- Context reranking.
- Repository semantic understanding.

### Definition of Done

The application retrieves repository information using both keyword matching and semantic similarity, providing more accurate AI context while maintaining efficient retrieval performance.

---

## Phase 12 – AI Agent Features

### Goal

Transform the assistant from a conversational AI into an intelligent development assistant capable of generating and modifying source code safely.

### Planned Features

- AI code generation.
- AI code editing.
- File modification support.
- Refactoring suggestions.
- Documentation generation.
- Unit test generation.
- Git integration.
- Patch generation.
- Code review assistance.
- Terminal command generation.

### Definition of Done

The assistant can safely generate, edit, and improve project files while allowing the developer to review and approve all suggested changes before they are applied.

---

## Phase 13 – Desktop Experience

### Goal

Create a polished desktop experience that integrates repository exploration, AI conversations, and code editing into a unified development environment.

### Planned Features

- AI Chat interface.
- Conversation history.
- Monaco Editor integration.
- Syntax highlighting.
- Split editor layout.
- Streaming AI responses.
- Model selector.
- Theme support.
- Settings management.
- Keyboard shortcuts.
- Performance optimization.

### Definition of Done

The desktop application provides a professional IDE-like experience with integrated AI assistance, repository navigation, and responsive user interactions.

---

## Phase 14 – Production Ready

### Goal

Prepare the application for public release by improving reliability, extensibility, performance, and deployment.

### Planned Features

- Plugin system foundation.
- Comprehensive error handling.
- Performance optimization.
- Logging and diagnostics.
- Application settings persistence.
- Automatic update preparation.
- Installer generation.
- Packaging improvements.
- Documentation completion.
- Production testing.

### Definition of Done

The application is stable, maintainable, well-documented, production-ready, and can be distributed as a complete desktop AI development assistant with support for future extensions.