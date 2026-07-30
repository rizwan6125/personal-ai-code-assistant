import type {
  AIContext,
  ChatServiceRequest,
} from "@personal-ai/shared";

import { ContextIntentClassifier } from "./ContextIntentClassifier";
import { contextIntentStrategyFactory } from "./ContextIntentStrategyFactory";

import { CodeIntent } from "../code-intelligence/CodeIntent";
import { CodeIntentClassifier } from "../code-intelligence/CodeIntentClassifier";
import { codeIntelligenceRouter } from "../code-intelligence/CodeIntelligenceRouter";

export class ContextBuilder {
  constructor(
  private readonly intentClassifier: Pick<
    ContextIntentClassifier,
    "classify"
  > = new ContextIntentClassifier(),

  private readonly codeIntentClassifier: Pick<
    CodeIntentClassifier,
    "classify"
  > = new CodeIntentClassifier(),

  private readonly strategyFactory: Pick<
    typeof contextIntentStrategyFactory,
    "get"
  > = contextIntentStrategyFactory,

  private readonly codeRouter: Pick<
    typeof codeIntelligenceRouter,
    "handle"
  > = codeIntelligenceRouter
) {}

  /**
   * Builds all context required for
   * the current request.
   */
  async build(
    request: ChatServiceRequest
  ): Promise<{
    repositorySummary?: AIContext;
    retrievedContext?: string;
    codeContext?: string;
  }> {
    const lastMessage =
      request.messages.at(-1);

    if (!lastMessage) {
      return {};
    }

    const question =
      lastMessage.content;

    const contextIntent =
      this.intentClassifier.classify(
        question
      );

    const codeIntent =
      this.codeIntentClassifier.classify(
        question
      );

    const codeContext =
      await this.buildCodeContext(
        request,
        codeIntent,
        question
      );

    this.logRouting(
      contextIntent,
      codeIntent
    );

    const strategy =
      this.strategyFactory.get(
        contextIntent
      );

    const result =
      await strategy.build(request);

    return {
      ...result,
      codeContext,
    };
  }

  /**
   * Builds AST-based code intelligence context.
   */
  private async buildCodeContext(
    request: ChatServiceRequest,
    intent: CodeIntent,
    question: string
  ): Promise<string | undefined> {
    if (intent === CodeIntent.NONE) {
      return;
    }

    if (!request.projectPath) {
      return;
    }

    return this.codeRouter.handle(
      intent,
      question,
      request.projectPath
    );
  }

  /**
   * Development-only routing logs.
   */
  private logRouting(
    contextIntent: unknown,
    codeIntent: unknown
  ): void {
    if (
      process.env.NODE_ENV !==
      "development"
    ) {
      return;
    }

    console.log(
      "\n========== CONTEXT ROUTER =========="
    );
    console.log(
      "Context Intent:",
      contextIntent
    );
    console.log(
      "Code Intent:",
      codeIntent
    );
    console.log(
      "====================================\n"
    );
  }
}

/**
 * Shared singleton.
 */
export const contextBuilder =
  new ContextBuilder();