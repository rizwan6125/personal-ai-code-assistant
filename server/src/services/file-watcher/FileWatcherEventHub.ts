import type { Response } from "express";
import type { WorkspaceEvent } from "@personal-ai/shared";

class FileWatcherEventHub {
  private clients = new Set<Response>();

  addClient(res: Response) {
    this.clients.add(res);

    res.on("close", () => {
      this.clients.delete(res);
    });
  }

  broadcast(event: WorkspaceEvent) {
    console.log(
      "[EventHub] Broadcasting:",
      event
    );

    console.log(
      "[EventHub] Clients:",
      this.clients.size
    );

    const payload =
      `data: ${JSON.stringify(event)}\n\n`;

    for (const client of this.clients) {
      client.write(payload);
    }
  }

  getClientCount() {
    return this.clients.size;
  }
}

export const fileWatcherEventHub =
  new FileWatcherEventHub();