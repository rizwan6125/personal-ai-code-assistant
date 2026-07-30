import { dependencyGraph } from "./DependencyGraph";

export interface ImpactAnalysisResult {
  target: string;
  affectedFiles: string[];
  impactLevel: "low" | "medium" | "high";
}

export class ImpactAnalyzer {
  analyze(
    target: string
  ): ImpactAnalysisResult {
    const affected =
      this.collectDependents(target);

    return {
      target,
      affectedFiles: affected,
      impactLevel:
        this.calculateImpact(
          affected.length
        ),
    };
  }

  /**
   * Recursively collect every file
   * that depends on the target.
   */
  private collectDependents(
    target: string
  ): string[] {
    const visited =
      new Set<string>();

    const visit = (
      file: string
    ) => {
      const dependents =
        dependencyGraph.getDependents(
          file
        );

      for (const dependent of dependents) {
        if (
          visited.has(
            dependent
          )
        ) {
          continue;
        }

        visited.add(
          dependent
        );

        visit(
          dependent
        );
      }
    };

    visit(target);

    return [...visited];
  }

  /**
   * Estimate impact.
   */
  private calculateImpact(
    affectedCount: number
  ): "low" | "medium" | "high" {
    if (affectedCount >= 20) {
      return "high";
    }

    if (affectedCount >= 5) {
      return "medium";
    }

    return "low";
  }
}

export const impactAnalyzer =
  new ImpactAnalyzer();