import type * as Monaco from "monaco-editor";

import { registerDefinitionProvider } from "./providers/definitionProvider";

let registered = false;

export function registerLanguageProviders(
  monaco: typeof Monaco
) {
  if (registered) {
    return;
  }

  registered = true;

  registerDefinitionProvider(monaco);
}