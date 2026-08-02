class WorkspaceManager {
  private static instance: WorkspaceManager;

  private readonly STORAGE_KEY =
    "personal-ai.workspace";

  private constructor() {}

  static getInstance(): WorkspaceManager {
    if (!WorkspaceManager.instance) {
      WorkspaceManager.instance =
        new WorkspaceManager();
    }

    return WorkspaceManager.instance;
  }

  getWorkspace(): WorkspaceState {
    const json = localStorage.getItem(
      this.STORAGE_KEY
    );

    if (!json) {
      return this.createDefault();
    }

    try {
      return JSON.parse(json);
    } catch {
      return this.createDefault();
    }
  }

  saveWorkspace(
    workspace: Partial<WorkspaceState>
  ) {
    const current = this.getWorkspace();

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify({
        ...current,
        ...workspace,
      })
    );
  }

  clear() {
    localStorage.removeItem(
      this.STORAGE_KEY
    );
  }

  private createDefault(): WorkspaceState {
    return {
      projectPath: "",
      openTabs: [],
      activeTab: -1,
    };
  }
}

export interface WorkspaceState {
  projectPath: string;

  openTabs: OpenTabState[];

  activeTab: number;
}

export interface OpenTabState {
  path: string;

  relativePath: string;
}

export const workspaceManager =
  WorkspaceManager.getInstance();