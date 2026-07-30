export enum ToolType {
  /**
   * No tool required.
   */
  NONE = "none",

  /**
   * Semantic navigation tools.
   */
  GO_TO_DEFINITION =
    "goto-definition",

  FIND_REFERENCES =
    "find-references",

  RENAME_SYMBOL =
    "rename-symbol",

  /**
   * AI generation tools.
   */
  GENERATE_CODE =
    "generate-code",

  /**
   * File system tools.
   */
  READ_FILE =
    "read-file",

  WRITE_FILE =
    "write-file",

  CREATE_FILE =
    "create-file",

  DELETE_FILE =
    "delete-file",

  RENAME_FILE =
    "rename-file",

  MOVE_FILE =
    "move-file",
}