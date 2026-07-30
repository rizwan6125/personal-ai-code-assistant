import type { Reference } from "./Reference";

/**
 * Stores every symbol usage within
 * a project for fast lookup.
 */
export class ReferenceIndex {
  /**
   * References grouped by symbol name.
   */
  private readonly references =
    new Map<string, Reference[]>();

  /**
   * Adds a symbol reference.
   */
  add(reference: Reference): void {
    const existing =
      this.references.get(
        reference.name
      );

    if (existing) {
      existing.push(reference);
      return;
    }

    this.references.set(
      reference.name,
      [reference]
    );
  }

  /**
   * Returns all usages of a symbol.
   */
  getBySymbol(
    name: string
  ): Reference[] {
    return (
      this.references.get(name) ?? []
    );
  }

  /**
   * Removes every indexed reference.
   */
  clear(): void {
    this.references.clear();
  }

  /**
   * Returns every indexed reference.
   */
  getAll(): Reference[] {
    return Array.from(
      this.references.values()
    ).flat();
  }

  /**
   * Total indexed references.
   */
  size(): number {
    return this.getAll().length;
  }
}

export const referenceIndex =
  new ReferenceIndex();