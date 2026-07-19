/**
 * AI Context Builder configuration.
 */
export const AI_CONTEXT_CONFIG = {
  /**
   * Maximum file size (1 MB) to include in AI context.
   */
  MAX_FILE_SIZE: 1024 * 1024,

  /**
   * Default number of lines per code chunk.
   */
  DEFAULT_CHUNK_SIZE: 150,

  /**
   * Supported source code file extensions.
   */
  SUPPORTED_EXTENSIONS: [
    "ts",
    "tsx",
    "js",
    "jsx",
    "json",
    "css",
    "scss",
    "html",
    "md",
    "yml",
    "yaml",
    "xml",
    "sql",
    "py",
    "java",
    "go",
    "rs",
    "php",
    "rb",
    "swift",
    "kt",
    "dart",
  ],
} as const;