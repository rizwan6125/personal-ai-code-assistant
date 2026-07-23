import type { AIContext } from "@personal-ai/shared";

import { projectStore } from "../indexing";
import { buildProjectContext } from "./buildProjectContext";

export class ContextService {
  async build(
    projectPath?: string
  ): Promise<AIContext | undefined> {
    if (!projectPath) {
      console.log("❌ No project path");
      return undefined;
    }

    console.log("Requested:", projectPath);

    console.log("\n========== CONTEXT STORE ==========");
console.log("Store Object:", projectStore);
console.log("Projects:", projectStore.getProjects());
console.log("==================================\n");

    const fileIndex =
      projectStore.get(projectPath);

    if (!fileIndex) {
      console.log("❌ No FileIndex found");
      return undefined;
    }

    console.log(
      "Indexed Files:",
      fileIndex.size()
    );

    return buildProjectContext(
      projectPath,
      fileIndex
    );
  }
}