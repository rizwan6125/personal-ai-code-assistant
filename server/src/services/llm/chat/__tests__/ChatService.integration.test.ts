import { describe, expect, it } from "vitest";

import { ChatService } from "../ChatService";

describe("ChatService Integration", () => {
  it("throws when project path is missing", async () => {
    const service = new ChatService();

    await expect(
      service.chat({
        projectPath: "",
        messages: [
          {
            role: "user",
            content: "Hello",
          },
        ],
      })
    ).rejects.toThrow(
      "Project path is required."
    );
  });

  it("throws when no messages exist", async () => {
    const service = new ChatService();

    await expect(
      service.chat({
        projectPath: "/tmp/project",
        messages: [],
      })
    ).rejects.toThrow(
      "At least one message is required."
    );
  });

  it("throws when last message is empty", async () => {
    const service = new ChatService();

    await expect(
      service.chat({
        projectPath: "/tmp/project",
        messages: [
          {
            role: "user",
            content: "",
          },
        ],
      })
    ).rejects.toThrow(
      "Last message cannot be empty."
    );
  });
});