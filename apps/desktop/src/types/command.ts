export interface Command {
  /**
   * Unique command identifier.
   */
  id: string;

  /**
   * Display title shown in the Command Palette.
   */
  title: string;

  /**
   * Optional secondary description.
   */
  description?: string;

  /**
   * Logical grouping used for filtering and organisation.
   *
   * Examples:
   * - File
   * - Search
   * - AI
   * - Git
   * - Workspace
   */
  category?: string;

  /**
   * Optional keyboard shortcut.
   */
  shortcut?: string;

  /**
   * Additional search terms used by fuzzy search.
   */
  keywords?: string[];

  /**
   * Optional icon identifier.
   * The UI can later map this to Lucide, Heroicons, etc.
   */
  icon?: string;

  /**
   * Determines whether the command should appear.
   * Defaults to visible.
   */
  isVisible?: () => boolean;

  /**
   * Determines whether the command is enabled.
   * Defaults to enabled.
   */
  isEnabled?: () => boolean;

  /**
   * Executes the command.
   */
  action(): void;
}