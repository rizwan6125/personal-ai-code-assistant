import type * as Monaco from "monaco-editor";

import { LanguageServiceManager } from "./LanguageServiceManager";
import { navigateToDefinition } from "./events";

export function registerGoToDefinition(
  editor: Monaco.editor.IStandaloneCodeEditor,
  monaco: typeof Monaco
) {
  const manager = LanguageServiceManager.getInstance();

  async function goToDefinition() {
    const model = editor.getModel();

    if (!model) {
      return;
    }

    const position = editor.getPosition();

    if (!position) {
      return;
    }

    console.log("🚀 Custom Go To Definition");

    const definition = await manager.provideDefinition(
      model,
      position
    );

    if (!definition) {
      console.log("❌ Definition not found");
      return;
    }

    console.log("✅ Navigate:", definition);

    await navigateToDefinition(definition);
  }

  // F12
  editor.addAction({
    id: "personal-ai.gotoDefinition",

    label: "Go to Definition",

    keybindings: [monaco.KeyCode.F12],

    run: async () => {
      await goToDefinition();
    },
  });

  // Ctrl + Click
  editor.onMouseDown(async (e) => {
    if (
      e.event.ctrlKey &&
      e.target.type ===
        monaco.editor.MouseTargetType.CONTENT_TEXT
    ) {
      e.event.preventDefault();

      await goToDefinition();
    }
  });
}