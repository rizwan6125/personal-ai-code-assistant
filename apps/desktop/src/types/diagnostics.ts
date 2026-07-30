export type DiagnosticSeverity =
  | "error"
  | "warning"
  | "info"
  | "hint";

export interface Diagnostic {
  id: string;

  filePath: string;

  relativePath: string;

  message: string;

  severity: DiagnosticSeverity;

  line: number;

  column: number;

  source?: string;

  code?: string;
}