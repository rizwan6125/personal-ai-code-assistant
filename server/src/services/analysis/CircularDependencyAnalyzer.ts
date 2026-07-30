import { dependencyGraph } from "./DependencyGraph";

export class CircularDependencyAnalyzer {
  /**
   * Find all circular dependencies.
   */
  findCycles(): string[][] {
    const cycles: string[][] = [];
    const visited = new Set<string>();

    for (const file of dependencyGraph.getFiles()) {
      this.depthFirstSearch(
        file,
        [],
        visited,
        cycles
      );
    }

    return this.removeDuplicates(cycles);
  }

  /**
   * Depth-first traversal.
   */
  private depthFirstSearch(
    current: string,
    stack: string[],
    visited: Set<string>,
    cycles: string[][]
  ): void {
    if (stack.includes(current)) {
      const cycle = stack.slice(
        stack.indexOf(current)
      );

      cycle.push(current);

      cycles.push(cycle);

      return;
    }

    if (visited.has(current)) {
      return;
    }

    visited.add(current);

    const dependencies =
      dependencyGraph.getDependencies(
        current
      );

    for (const dependency of dependencies) {
      this.depthFirstSearch(
        dependency,
        [...stack, current],
        visited,
        cycles
      );
    }
  }

  /**
   * Remove duplicate cycles.
   */
  private removeDuplicates(
    cycles: string[][]
  ): string[][] {
    const unique = new Map<
      string,
      string[]
    >();

    for (const cycle of cycles) {
      const key = [...cycle]
        .sort()
        .join("|");

      if (!unique.has(key)) {
        unique.set(key, cycle);
      }
    }

    return [...unique.values()];
  }

  /**
   * Convenience helper.
   */
  hasCycles(): boolean {
    return this.findCycles().length > 0;
  }
}

export const circularDependencyAnalyzer =
  new CircularDependencyAnalyzer();