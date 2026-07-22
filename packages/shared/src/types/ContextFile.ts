import { CodeChunk } from "./CodeChunk";

export interface ContextFile {
  /**
   * Absolute file path.
   */
  path: string;

  /**
   * Project-relative path.
   */
  relativePath: string;

  /**
   * File name.
   */
  name: string;

  /**
   * File extension.
   */
  extension: string;

  /**
   * Programming language.
   */
  language: string;

  /**
   * File size in bytes.
   */
  size: number;

  /**
   * Last modified timestamp.
   */
  lastModified: number;

  /**
   * AI chunks.
   */
  chunks: CodeChunk[];


}