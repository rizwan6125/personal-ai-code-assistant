import type {
  FindReferencesResult,
  GoToDefinitionResult,
} from "./results";

export type ToolResponse =
  | GoToDefinitionResult
  | FindReferencesResult;