import type * as Monaco from "monaco-editor";

import { registerDefinitionProvider } from "./providers/definitionProvider";
import { registerHoverProvider } from "./providers/hoverProvider";

let registered = false;

export function registerLanguageProviders(
  monaco: typeof Monaco
) {
  if (registered) {
    return;
  }

  registered = true;

  registerDefinitionProvider(monaco);
  registerHoverProvider(monaco);
}