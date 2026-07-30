import type { Patch } from "../patch/Patch";

/**
 * Result returned by EditService.
 */
export interface EditResult {
  /**
   * Generated patches.
   */
  patches: Patch[];

  /**
   * Human-readable preview.
   */
  preview: string;

  /**
   * Whether every patch
   * is valid.
   */
  valid: boolean;
}