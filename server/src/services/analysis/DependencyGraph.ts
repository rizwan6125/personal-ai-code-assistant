import path from "path";

/**
 * Represents a dependency between two files.
 */
export interface DependencyEdge {
  from: string;
  to: string;
  type: "import" | "export";
}

/**
 * Repository dependency graph.
 *
 * Stores relationships between files and modules.
 */
export class DependencyGraph {
  /**
   * Outgoing dependencies.
   *
   * Key:
   * File path
   */
  private readonly outgoing =
    new Map<string, Set<string>>();

  /**
   * Incoming dependencies.
   *
   * Key:
   * File path
   */
  private readonly incoming =
    new Map<string, Set<string>>();

  /**
   * Dependency edges.
   */
  private readonly edges: DependencyEdge[] =
    [];

  /**
   * Adds a dependency.
   */
  addEdge(
    from: string,
    to: string,
    type: DependencyEdge["type"] = "import"
  ): void {
    this.edges.push({
      from,
      to,
      type,
    });

    let outgoing =
      this.outgoing.get(from);

    if (!outgoing) {
      outgoing = new Set();

      this.outgoing.set(
        from,
        outgoing
      );
    }

    outgoing.add(to);

    let incoming =
      this.incoming.get(to);

    if (!incoming) {
      incoming = new Set();

      this.incoming.set(
        to,
        incoming
      );
    }

    incoming.add(from);
  }

  /**
   * Files imported by this file.
   */
  getDependencies(
    file: string
  ): string[] {
    return [
      ...(this.outgoing.get(file) ??
        []),
    ];
  }

  /**
   * Files that depend on this file.
   */
  getDependents(
    file: string
  ): string[] {
    return [
      ...(this.incoming.get(file) ??
        []),
    ];
  }

  /**
   * Checks whether a dependency exists.
   */
  hasDependency(
    from: string,
    to: string
  ): boolean {
    return (
      this.outgoing
        .get(from)
        ?.has(to) ?? false
    );
  }

  /**
   * Returns all graph edges.
   */
  getEdges(): DependencyEdge[] {
    return [...this.edges];
  }

  /**
   * Returns every known file.
   */
  getFiles(): string[] {
    return [
      ...new Set([
        ...this.outgoing.keys(),
        ...this.incoming.keys(),
      ]),
    ];
  }

  /**
   * Returns a simple repository summary.
   */
  getSummary(): {
    files: number;
    dependencies: number;
  } {
    return {
      files: this.getFiles().length,
      dependencies:
        this.edges.length,
    };
  }

  /**
   * Returns a readable filename.
   */
  getDisplayName(
    file: string
  ): string {
    return path.basename(file);
  }

  /**
   * Clears the graph.
   */
  clear(): void {
    this.edges.length = 0;
    this.outgoing.clear();
    this.incoming.clear();
  }
}

/**
 * Shared singleton.
 */
export const dependencyGraph =
  new DependencyGraph();