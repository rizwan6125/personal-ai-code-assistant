import { ContextIntent } from "./ContextIntent";

import type { ContextStrategy } from "./strategies/ContextStrategy";

import { GeneralContextStrategy } from "./strategies/GeneralContextStrategy";
import { RepositoryContextStrategy } from "./strategies/RepositoryContextStrategy";
import { CurrentFileContextStrategy } from "./strategies/CurrentFileContextStrategy";
import { CrossFileContextStrategy } from "./strategies/CrossFileContextStrategy";

/**
 * Chooses the appropriate strategy
 * based on the detected context intent.
 */
export class ContextIntentStrategyFactory {
  private readonly generalStrategy =
    new GeneralContextStrategy();

  private readonly repositoryStrategy =
    new RepositoryContextStrategy();

  private readonly currentFileStrategy =
    new CurrentFileContextStrategy();

  private readonly crossFileStrategy =
    new CrossFileContextStrategy();

  get(
    intent: ContextIntent
  ): ContextStrategy {
    switch (intent) {
      case ContextIntent.CURRENT_FILE:
        return this.currentFileStrategy;

      case ContextIntent.REPOSITORY:
        return this.repositoryStrategy;

      case ContextIntent.CROSS_FILE:
        return this.crossFileStrategy;

      case ContextIntent.GENERAL:
      default:
        return this.generalStrategy;
    }
  }
}

/**
 * Shared singleton.
 */
export const contextIntentStrategyFactory =
  new ContextIntentStrategyFactory();