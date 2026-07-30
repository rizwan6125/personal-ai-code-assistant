import { describe, expect, it } from "vitest";

import {
  FileType,
  type FileNode,
} from "@personal-ai/shared";

import { RepositorySummaryBuilder } from "./RepositorySummaryBuilder";

describe("RepositorySummaryBuilder", () => {
  const builder =
    new RepositorySummaryBuilder();

  function createRoot(
    name = "PersonalAI"
  ): FileNode {
    return {
      name,
      path: "/project",
      relativePath: "",
      type: FileType.DIRECTORY,
      children: [
        {
          name: "src",
          path: "/project/src",
          relativePath: "src",
          type: FileType.DIRECTORY,
          children: [
            {
              name: "App.ts",
              path: "/project/src/App.ts",
              relativePath: "src/App.ts",
              type: FileType.FILE,
            },
            {
              name: "index.ts",
              path: "/project/src/index.ts",
              relativePath: "src/index.ts",
              type: FileType.FILE,
            },
          ],
        },
        {
          name: "package.json",
          path: "/project/package.json",
          relativePath: "package.json",
          type: FileType.FILE,
        },
      ],
    };
  }

  it("builds a repository summary", () => {
    const summary =
      builder.build(createRoot());

    expect(summary.projectName)
      .toBe("PersonalAI");

    expect(summary.totalFiles)
      .toBeGreaterThan(0);

    expect(summary.rootFolders)
      .toContain("src");

    expect(summary.overview)
      .toContain("Project: PersonalAI");
  });

  it("uses a default project name when missing", () => {
    const summary =
      builder.build(createRoot(""));

    expect(summary.projectName)
      .toBe("Unknown Project");
  });

  it("creates an overview", () => {
    const summary =
      builder.build(createRoot());

    expect(summary.overview)
      .toContain("Project:");

    expect(summary.overview)
      .toContain("Files:");

    expect(summary.overview)
      .toContain("Languages:");

    expect(summary.overview)
      .toContain("Root folders:");

    expect(summary.overview)
      .toContain("Important folders:");
  });

  it("handles projects without folders", () => {
    const root: FileNode = {
      name: "Simple",
      path: "/simple",
      relativePath: "",
      type: FileType.DIRECTORY,
      children: [],
    };

    const summary =
      builder.build(root);

    expect(summary.rootFolders)
      .toEqual([]);

    expect(summary.projectName)
      .toBe("Simple");
  });

  it("handles projects without languages", () => {
    const root: FileNode = {
      name: "Empty",
      path: "/empty",
      relativePath: "",
      type: FileType.DIRECTORY,
      children: [],
    };

    const summary =
      builder.build(root);

    expect(summary.overview)
      .toContain("Languages: None detected");
  });

  it("handles projects without important folders", () => {
    const root: FileNode = {
      name: "Empty",
      path: "/empty",
      relativePath: "",
      type: FileType.DIRECTORY,
      children: [],
    };

    const summary =
      builder.build(root);

    expect(summary.overview)
      .toContain("Important folders: None");
  });

  it("includes file count in overview", () => {
    const summary =
      builder.build(createRoot());

    expect(summary.overview)
      .toContain(
        `Files: ${summary.totalFiles}`
      );
  });

  it("returns consistent repository metadata", () => {
  const summary =
    builder.build(createRoot());

  expect(summary.projectName)
    .toBe("PersonalAI");

  expect(summary.totalFiles)
    .toBeGreaterThan(0);

  expect(summary.rootFolders.length)
    .toBeGreaterThan(0);

  expect(summary.importantFolders.length)
    .toBeGreaterThan(0);

  expect(summary.languages)
    .toBeDefined();

  expect(summary.overview.length)
    .toBeGreaterThan(0);
});
});