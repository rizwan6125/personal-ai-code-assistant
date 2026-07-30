import type { Reference } from "../../code-intelligence/Reference";

export interface FindReferencesResult {
  /**
   * Result discriminator.
   */
  type: "find-references";

  /**
   * Every indexed reference
   * for the requested symbol.
   */
  references: Reference[];
}