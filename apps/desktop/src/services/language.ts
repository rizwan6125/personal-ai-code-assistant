import { apiRequest } from "./api";

import type {
  DefinitionRequest,
  DefinitionLocation,
  HoverRequest,
  HoverResponse,
} from "@personal-ai/shared";

/**
 * Go To Definition
 */
export async function getDefinition(
  request: DefinitionRequest
): Promise<DefinitionLocation | null> {
  return apiRequest<DefinitionLocation | null>(
    "/language/definition",
    request
  );
}

/**
 * Hover Information
 */
export async function getHover(
  request: HoverRequest
): Promise<HoverResponse | null> {
  return apiRequest<HoverResponse | null>(
    "/language/hover",
    request
  );
}