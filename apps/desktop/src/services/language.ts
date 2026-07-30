import { apiRequest } from "./api";

import type {
  DefinitionRequest,
  DefinitionLocation,
} from "@personal-ai/shared";

export async function getDefinition(
  request: DefinitionRequest
): Promise<DefinitionLocation | null> {
  return apiRequest<DefinitionLocation | null>(
    "/language/definition",
    request
  );
}