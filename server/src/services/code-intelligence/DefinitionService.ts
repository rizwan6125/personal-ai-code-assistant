import type {
  DefinitionLocation,
} from "@personal-ai/shared";

import { projectStore } from "../indexing";

import path from "node:path";

export class DefinitionService {
  getDefinition(
    projectPath: string,
    filePath: string,
    position: number
  ): DefinitionLocation | null {
    console.log("\n======================================");
    console.log("      DEFINITION SERVICE");
    console.log("======================================");

    console.log("Project Path:");
    console.log(projectPath);

    console.log("File Path:");
    console.log(filePath);

    console.log("Position:");
    console.log(position);

    console.log("\nProject Store:");

    console.log(
      "Available Projects:",
      projectStore.getProjects()
    );

    console.log(
      "Has Project:",
      projectStore.has(projectPath)
    );

    const project =
      projectStore.getProject(projectPath);

    console.log(
      "Project Found:",
      !!project
    );

    if (!project) {
      console.log(
        "❌ Project not found in ProjectStore."
      );
      console.log("======================================\n");

      return null;
    }

    console.log(
      "Language Service Exists:",
      !!project.languageService
    );

    console.log(
      "Program Exists:",
      !!project.program
    );

    console.log(
      "Looking up definition..."
    );

    // ---------------------------------------------
    // DEBUG: Compare incoming path with TS Program
    // ---------------------------------------------
    const sourceFiles =
      project.program.getSourceFiles();

    console.log("\nRequested File:");
    console.log(filePath);

    const matchedSourceFile =
      sourceFiles.find(
        (sf) =>
          sf.fileName.toLowerCase() ===
          filePath.toLowerCase()
      );

    console.log(
      "Exact Match:",
      !!matchedSourceFile
    );

    if (matchedSourceFile) {
      console.log(
        "Matched File:"
      );
      console.log(
        matchedSourceFile.fileName
      );
    } else {
      console.log(
        "\nFirst 20 Source Files:"
      );

      sourceFiles
        .slice(0, 20)
        .forEach((sf) =>
          console.log(sf.fileName)
        );
    }

    const actualFilePath =
      matchedSourceFile?.fileName ??
      filePath;

    console.log(
      "\nUsing File:"
    );
    console.log(actualFilePath);

    const definitions =
      project.languageService.getDefinitionAtPosition(
        actualFilePath,
        position
      );

    console.log(
      "\nRaw Definitions:"
    );
    console.log(definitions);

    if (!definitions?.length) {
      console.log(
        "❌ No definition found."
      );
      console.log("======================================\n");

      return null;
    }

    const definition =
      definitions[0];

    console.log(
      "✅ Definition Found:"
    );
    console.log(definition);

    console.log(
      "======================================\n"
    );

    return {
      filePath:
        definition.fileName,

      relativePath: path
        .relative(
          projectPath,
          definition.fileName
        )
        .replace(/\\/g, "/"),

      textSpan: {
        start:
          definition.textSpan.start,
        length:
          definition.textSpan.length,
      },

      kind: definition.kind,

      name: definition.name,

      containerName:
        definition.containerName,
    };
  }
}

export const definitionService =
  new DefinitionService();