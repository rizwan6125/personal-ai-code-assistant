import type { AIContext } from "@personal-ai/shared";

import { projectStore } from "../indexing";
import { buildProjectContext } from "./buildProjectContext";

export class ContextService {
  async build(projectPath?: string): Promise<AIContext | undefined> {
    if (!projectPath) {
      return undefined;
    }

    const fileIndex = projectStore.get();

    return buildProjectContext(projectPath, fileIndex);
  }
}