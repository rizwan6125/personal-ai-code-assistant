import type { WorkspaceEvent } from "@personal-ai/shared";

class FileSyncService {
  private source?: EventSource;

  private listeners = new Set<
    (event: WorkspaceEvent) => void
  >();

  connect() {
    if (this.source) {
      console.log(
        "[FileSync] Already connected."
      );
      return;
    }

    console.log(
      "[FileSync] Connecting..."
    );

    this.source = new EventSource(
      "http://localhost:3001/events"
    );

    this.source.onopen = () => {
      console.log(
        "🟢 [FileSync] Connected."
      );
    };

    this.source.onmessage = (event) => {
      console.log("📨 RAW EVENT:");
      console.log(event);

      console.log("📨 DATA:");
      console.log(event.data);

      try {
        const payload = JSON.parse(
          event.data
        ) as WorkspaceEvent;

        console.log("📨 PARSED:");
        console.log(payload);

        console.log(
          "Listeners:",
          this.listeners.size
        );

        for (const listener of this.listeners) {
          console.log(
            "➡ Calling listener..."
          );

          listener(payload);
        }
      } catch (error) {
        console.error(
          "❌ Failed to parse SSE message"
        );

        console.error(error);
      }
    };

    this.source.onerror = (error) => {
      console.error(
        "🔴 [FileSync] Error"
      );

      console.error(error);
    };
  }

  disconnect() {
    console.log(
      "[FileSync] Disconnect"
    );

    this.source?.close();
    this.source = undefined;
  }

  subscribe(
    listener: (
      event: WorkspaceEvent
    ) => void
  ) {
    const stack = new Error().stack;

    console.log(
      "================================"
    );
    console.log(
      "Subscriber added"
    );
    console.log(stack);
    console.log(
      "================================"
    );

    this.listeners.add(listener);

    return () => {
      console.log(
        "================================"
      );
      console.log(
        "Subscriber removed"
      );
      console.log(stack);
      console.log(
        "================================"
      );

      this.listeners.delete(listener);
    };
  }
}

export const fileSyncService =
  new FileSyncService();