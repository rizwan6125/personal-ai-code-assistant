import { ContextIntent } from "./ContextIntent";

export class ContextIntentClassifier {
  classify(question: string): ContextIntent {
  const q = question.toLowerCase();

  // Repository-wide questions
  if (
    /\b(entire project|whole project|architecture|repository|overall|project structure|summari[sz]e project|system design)\b/.test(
      q
    )
  ) {
    return ContextIntent.REPOSITORY;
  }

  // Cross-file analysis
  if (
    /\b(where is|who calls|which file|across|relationship|communicate|used by|dependency|references?|call graph)\b/.test(
      q
    )
  ) {
    return ContextIntent.CROSS_FILE;
  }

  // Bug fixing
  if (
    /\b(fix|bug|error|exception|crash|issue|fails?|broken|resolve)\b/.test(
      q
    )
  ) {
    return ContextIntent.BUG_FIX;
  }

  // Refactoring
  if (
    /\b(refactor|rename|extract|restructure|clean up|simplify|optimi[sz]e)\b/.test(
      q
    )
  ) {
    return ContextIntent.REFACTOR;
  }

  // Code generation
  if (
    /\b(generate|create|write|implement|build|add|scaffold)\b/.test(
      q
    )
  ) {
    return ContextIntent.GENERATE;
  }

  // Repository search
  if (
    /\b(find|search|locate|show me|list)\b/.test(
      q
    )
  ) {
    return ContextIntent.SEARCH;
  }

  // Code explanation
  if (
    /\b(explain|describe|walk me through|how does)\b/.test(
      q
    )
  ) {
    return ContextIntent.EXPLAIN;
  }

  // Current file
  if (
    /\b(this file|current file|this component|this function|this class|review this)\b/.test(
      q
    )
  ) {
    return ContextIntent.CURRENT_FILE;
  }

  return ContextIntent.GENERAL;
}
}