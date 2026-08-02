import { FileWatcherService } from "./FileWatcherService";

class FileWatcherManager {
  private watcher =
    new FileWatcherService();

  /**
   * Returns the shared FileWatcherService instance.
   */
  getWatcher(): FileWatcherService {
    return this.watcher;
  }

  /**
   * Switch to a different workspace.
   */
  async watch(
    workspace: string
  ): Promise<void> {
    console.log(
      "[FileWatcherManager] watch() called"
    );
    console.log(
      "[FileWatcherManager] Workspace:",
      workspace
    );

    await this.watcher.start(
      workspace
    );

    console.log(
      "[FileWatcherManager] Watcher started."
    );
  }

  /**
   * Stop watching the current workspace.
   */
  async stop(): Promise<void> {
    console.log(
      "[FileWatcherManager] stop() called"
    );

    await this.watcher.stop();

    console.log(
      "[FileWatcherManager] Watcher stopped."
    );
  }
}

export const fileWatcherManager =
  new FileWatcherManager();