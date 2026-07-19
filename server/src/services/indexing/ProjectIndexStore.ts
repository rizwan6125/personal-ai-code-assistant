import { FileIndex } from "./FileIndex";

class ProjectIndexStore {
  private index = new FileIndex();

  get(): FileIndex {
    return this.index;
  }

  clear(): void {
    this.index.clear();
  }

  replace(index: FileIndex): void {
    this.index = index;
  }
}

export const projectStore = new ProjectIndexStore();