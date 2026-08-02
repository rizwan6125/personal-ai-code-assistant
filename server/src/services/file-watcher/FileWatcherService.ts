import chokidar, { FSWatcher } from "chokidar";
import { EventEmitter } from "events";
import path from "path";

import { FileType } from "@personal-ai/shared";

import type {
  FileNode,
  WorkspaceEvent,
} from "@personal-ai/shared";

import { FileWatcherEvent } from "./FileWatcherEvents";
import { fileWatcherEventHub } from "./FileWatcherEventHub";

export class FileWatcherService extends EventEmitter {
  private watcher?: FSWatcher;

  private workspace = "";

  /**
   * Start watching a workspace.
   */
  async start(workspace: string): Promise<void> {
    await this.stop();

    this.workspace = workspace;

    this.watcher = chokidar.watch(workspace, {
      persistent: true,
      ignoreInitial: true,

      // IMPORTANT
      followSymlinks: false,

      ignored: (filePath) => {
        const normalized =
          filePath.replace(/\\/g, "/");

        return (
          normalized.includes("/node_modules/") ||
          normalized.includes("/.git/") ||
          normalized.includes("/dist/") ||
          normalized.includes("/build/") ||
          normalized.includes("/.next/") ||
          normalized.includes("/.turbo/") ||
          normalized.includes("/.cache/") ||
          normalized.includes("/coverage/")
        );
      },
    });

    this.watcher.on("add", (filePath) => {
      console.log("================================");
      console.log("[WATCH ADD]");
      console.log(filePath);
      console.log("================================");

      this.emitCreated(filePath);
    });

    this.watcher.on("change", (filePath) => {
      console.log("================================");
      console.log("[WATCH CHANGE]");
      console.log(filePath);
      console.log("================================");

      this.emitSimple(
        FileWatcherEvent.CHANGED,
        filePath
      );
    });

    this.watcher.on("unlink", (filePath) => {
      console.log("================================");
      console.log("[WATCH DELETE]");
      console.log(filePath);
      console.log("================================");

      this.emitSimple(
        FileWatcherEvent.DELETED,
        filePath
      );
    });

    console.log(
      "[FileWatcher] Watching:",
      workspace
    );
  }

  /**
   * Stop watching.
   */
  async stop(): Promise<void> {
    if (!this.watcher) {
      return;
    }

    await this.watcher.close();

    this.watcher = undefined;

    console.log(
      "[FileWatcher] Stopped."
    );
  }

  /**
   * Build a FileNode from an absolute path.
   */
  private buildNode(
    absolutePath: string
  ): FileNode {
    return {
      name: path.basename(
        absolutePath
      ),

      path: absolutePath,

      relativePath: path.relative(
        this.workspace,
        absolutePath
      ),

      type: FileType.FILE,
    };
  }

  /**
   * Emit created event.
   */
  private emitCreated(
    absolutePath: string
  ) {
    const event: WorkspaceEvent = {
      type: FileWatcherEvent.CREATED,
      path: absolutePath,
      node: this.buildNode(
        absolutePath
      ),
    };

    console.log(
      "[WorkspaceEvent]",
      event
    );

    this.emit("change", event);

    fileWatcherEventHub.broadcast(
      event
    );
  }

  /**
   * Emit changed / deleted events.
   */
  private emitSimple(
    type: FileWatcherEvent,
    absolutePath: string
  ) {
    const event: WorkspaceEvent = {
      type,
      path: absolutePath,
    };

    console.log(
      "[WorkspaceEvent]",
      event
    );

    this.emit("change", event);

    fileWatcherEventHub.broadcast(
      event
    );
  }
}