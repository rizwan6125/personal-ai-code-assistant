import type {
  IndexedFile,
} from "@personal-ai/shared";

import type {
  Symbol,
} from "../code-intelligence/Symbol";

import type {
  Reference,
} from "../code-intelligence/Reference";

export class FileIndex {
  /**
   * Primary index
   * Key: Absolute file path
   */
  private readonly filesByPath =
    new Map<string, IndexedFile>();

  /**
   * Secondary index
   * Key: File name
   */
  private readonly filesByName =
    new Map<string, IndexedFile[]>();

  /**
   * Secondary index
   * Key: File extension
   */
  private readonly filesByExtension =
    new Map<string, IndexedFile[]>();

  /**
   * Symbol declaration index.
   */
  private readonly symbolsByName =
    new Map<string, Symbol[]>();

  /**
   * Symbol reference index.
   */
  private readonly referencesByName =
    new Map<string, Reference[]>();

  /**
   * Add a file to every index.
   */
  add(file: IndexedFile): void {
    this.filesByPath.set(
      file.path,
      file
    );

    const filesWithSameName =
      this.filesByName.get(file.name) ??
      [];

    filesWithSameName.push(file);

    this.filesByName.set(
      file.name,
      filesWithSameName
    );

    const filesWithSameExtension =
      this.filesByExtension.get(
        file.extension
      ) ?? [];

    filesWithSameExtension.push(file);

    this.filesByExtension.set(
      file.extension,
      filesWithSameExtension
    );
  }

  /**
   * Update an existing file.
   * If it does not exist it will be added.
   */
  update(file: IndexedFile): void {
    this.remove(file.path);
    this.add(file);
  }

  /**
   * Remove a file from every index.
   */
  remove(path: string): void {
    const file =
      this.filesByPath.get(path);

    if (!file) {
      return;
    }

    this.filesByPath.delete(path);

    const sameName =
      this.filesByName.get(file.name);

    if (sameName) {
      const filtered =
        sameName.filter(
          (f) => f.path !== path
        );

      if (filtered.length === 0) {
        this.filesByName.delete(
          file.name
        );
      } else {
        this.filesByName.set(
          file.name,
          filtered
        );
      }
    }

    const sameExtension =
      this.filesByExtension.get(
        file.extension
      );

    if (sameExtension) {
      const filtered =
        sameExtension.filter(
          (f) => f.path !== path
        );

      if (filtered.length === 0) {
        this.filesByExtension.delete(
          file.extension
        );
      } else {
        this.filesByExtension.set(
          file.extension,
          filtered
        );
      }
    }

    this.removeSymbolsForFile(path);
    this.removeReferencesForFile(path);
  }

  /**
   * Register a symbol declaration.
   */
  addSymbol(
    symbol: Symbol
  ): void {
    const symbols =
      this.symbolsByName.get(
        symbol.name
      ) ?? [];

    symbols.push(symbol);

    this.symbolsByName.set(
      symbol.name,
      symbols
    );
  }

  /**
   * Register a symbol reference.
   */
  addReference(
    reference: Reference
  ): void {
    const references =
      this.referencesByName.get(
        reference.name
      ) ?? [];

    references.push(reference);

    this.referencesByName.set(
      reference.name,
      references
    );
  }

  /**
   * Remove every symbol declared
   * inside a specific file.
   */
  removeSymbolsForFile(
    filePath: string
  ): void {
    for (const [
      name,
      symbols,
    ] of this.symbolsByName) {
      const filtered =
        symbols.filter(
          (symbol) =>
            symbol.filePath !==
            filePath
        );

      if (filtered.length === 0) {
        this.symbolsByName.delete(
          name
        );
      } else {
        this.symbolsByName.set(
          name,
          filtered
        );
      }
    }
  }

  /**
   * Remove every reference inside
   * a specific file.
   */
  removeReferencesForFile(
    filePath: string
  ): void {
    for (const [
      name,
      references,
    ] of this.referencesByName) {
      const filtered =
        references.filter(
          (reference) =>
            reference.filePath !==
            filePath
        );

      if (filtered.length === 0) {
        this.referencesByName.delete(
          name
        );
      } else {
        this.referencesByName.set(
          name,
          filtered
        );
      }
    }
  }

  /**
   * Returns all declarations
   * for the requested symbol.
   */
  getBySymbol(
    name: string
  ): Symbol[] {
    return (
      this.symbolsByName.get(name) ??
      []
    );
  }

  /**
   * Returns every reference
   * to the requested symbol.
   */
  getReferences(
    name: string
  ): Reference[] {
    return (
      this.referencesByName.get(name) ??
      []
    );
  }

  /**
   * Get a file by its absolute path.
   */
  get(
    path: string
  ): IndexedFile | undefined {
    return this.filesByPath.get(path);
  }

  /**
   * Check whether a file exists.
   */
  has(
    path: string
  ): boolean {
    return this.filesByPath.has(path);
  }

  /**
   * Get all indexed files.
   */
  getAll(): IndexedFile[] {
    return [
      ...this.filesByPath.values(),
    ];
  }

  /**
   * Get all files with the same name.
   */
  getByName(
    name: string
  ): IndexedFile[] {
    return (
      this.filesByName.get(name) ??
      []
    );
  }

  /**
   * Get all files with the same extension.
   */
  getByExtension(
    extension: string
  ): IndexedFile[] {
    return (
      this.filesByExtension.get(
        extension
      ) ?? []
    );
  }

  /**
   * Number of indexed files.
   */
  size(): number {
    return this.filesByPath.size;
  }

  /**
   * Remove every index.
   */
  clear(): void {
    this.filesByPath.clear();
    this.filesByName.clear();
    this.filesByExtension.clear();
    this.symbolsByName.clear();
    this.referencesByName.clear();
  }
}