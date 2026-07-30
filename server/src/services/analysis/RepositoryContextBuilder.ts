import { architectureAnalyzer } from "./ArchitectureAnalyzer";
import { repositoryIntelligence } from "./RepositoryIntelligence";

export interface RepositoryContext {
  overview: ReturnType<
    typeof repositoryIntelligence.getOverview
  >;

  architecture: string;

  relatedFiles: string[];

  recommendations: string[];
}

export class RepositoryContextBuilder {
  build(
    query: string
  ): RepositoryContext {
    const overview =
      repositoryIntelligence.getOverview();

    const relatedFiles =
      repositoryIntelligence.searchFiles(
        query
      );

    const architecture =
      architectureAnalyzer.summarize();

    const recommendations: string[] =
      [];

    if (
      overview.circularDependencies > 0
    ) {
      recommendations.push(
        "Repository contains circular dependencies."
      );
    }

    if (
      relatedFiles.length === 0
    ) {
      recommendations.push(
        "No closely related files found."
      );
    }

    return {
      overview,
      architecture,
      relatedFiles,
      recommendations,
    };
  }
}

export const repositoryContextBuilder =
  new RepositoryContextBuilder();