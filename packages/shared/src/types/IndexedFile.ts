export interface IndexedFile {
  /**
   * Absolute path on disk.
   */
  path: string;

  /**
   * Path relative to the project root.
   */
  relativePath: string;

  /**
   * File name.
   */
  name: string;

  /**
   * File extension.
   * Example:
   * ts
   * tsx
   * dart
   * json
   */
  extension: string;

  /**
   * File size in bytes.
   */
  size: number;

  /**
   * Last modified time (Unix timestamp in milliseconds).
   */
  lastModified: number;
}