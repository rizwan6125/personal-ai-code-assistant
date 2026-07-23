import { ContextService } from "./ContextService";
import { RetrievalContextStrategy } from "./strategies/RetrievalContextStrategy";

/**
 * Available context building strategies.
 */
export type ContextStrategyType =
  | "full"
  | "retrieval";

export class ContextStrategyFactory {
  static create(
    strategy: ContextStrategyType = "full"
  ) {
    switch (strategy) {
      case "retrieval":
        return new RetrievalContextStrategy();

      case "full":
      default:
        return new ContextService();
    }
  }
}