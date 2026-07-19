import { FileIndex } from "../indexing";

/**
 * Learns important terms from the indexed project.
 */
export class ProjectVocabulary {
  /**
   * Extracts searchable vocabulary from the project.
   */
  build(index: FileIndex): Set<string> {
    const vocabulary = new Set<string>();

    for (const file of index.getAll()) {
      this.extractTerms(file.name, vocabulary);
      this.extractTerms(file.relativePath, vocabulary);
    }

    return vocabulary;
  }

  /**
   * Extracts normalized terms from text.
   */
  private extractTerms(
    value: string,
    vocabulary: Set<string>
  ): void {
    const words = value
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);

    for (const word of words) {
      if (word.length < 2) {
        continue;
      }

      vocabulary.add(word);
    }
  }
}