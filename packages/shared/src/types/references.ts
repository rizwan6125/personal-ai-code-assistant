export interface ReferenceLocation {
  filePath: string;

  relativePath: string;

  textSpan: {
    start: number;
    length: number;
  };

  isDefinition: boolean;
}

export interface ReferencesRequest {
  filePath: string;

  line: number;

  column: number;
}

export interface ReferencesResponse {
  references: ReferenceLocation[];
}