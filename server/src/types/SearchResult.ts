export interface SearchResult {
  /**
   * Absolute file path.
   */
  path: string;

  /**
   * Relative path inside the project.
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
}