import type * as Monaco from "monaco-editor";

import { LanguageServiceManager } from "../LanguageServiceManager";

export function registerHoverProvider(
  monaco: typeof Monaco
) {
  return monaco.languages.registerHoverProvider(
    "typescript",
    {
      async provideHover(
        model,
        position
      ) {
        const hover =
          await LanguageServiceManager
            .getInstance()
            .provideHover(
              model,
              position
            );

        if (
          !hover ||
          !hover.contents
        ) {
          return null;
        }

        return {
          range:
            model.getWordAtPosition(
              position
            )
              ? {
                  startLineNumber:
                    position.lineNumber,
                  endLineNumber:
                    position.lineNumber,
                  startColumn:
                    model.getWordAtPosition(
                      position
                    )!.startColumn,
                  endColumn:
                    model.getWordAtPosition(
                      position
                    )!.endColumn,
                }
              : undefined,

          contents: [
            {
              value:
                "```ts\n" +
                hover.contents +
                "\n```",
            },
          ],
        };
      },
    }
  );
}