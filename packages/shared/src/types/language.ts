export interface DefinitionRequest {
  projectPath: string;
  filePath: string;
  position: number;
}

export interface DefinitionLocation {
  filePath: string;

  // 👇 Add this
  relativePath: string;

  textSpan: {
    start: number;
    length: number;
  };

  kind?: string;
  name?: string;
  containerName?: string;
}

export type DefinitionResponse =
  DefinitionLocation | null;

  export interface HoverRequest {
  projectPath: string;
  filePath: string;
  position: number;
}

export interface HoverResponse {
  contents: string | null;
}