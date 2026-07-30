import type { DefinitionLocation } from "@personal-ai/shared";

export type DefinitionHandler = (
  definition: DefinitionLocation
) => Promise<void>;

let handler: DefinitionHandler | null = null;

export function setDefinitionHandler(
  fn: DefinitionHandler
) {
  handler = fn;
}

export function clearDefinitionHandler() {
  handler = null;
}

export async function navigateToDefinition(
  definition: DefinitionLocation
) {
  console.log("🚀 navigateToDefinition()");
  console.log(definition);

  if (!handler) {
    console.log("❌ No handler registered");
    return;
  }

  console.log("✅ Calling App handler");

  await handler(definition);

  console.log("✅ Handler finished");
}