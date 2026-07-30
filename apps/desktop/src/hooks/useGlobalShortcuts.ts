import { useEffect } from "react";

interface UseGlobalShortcutsProps {
  onSave(): void;

  onQuickOpen?(): void;

  onCommandPalette?(): void;

  onEscape?(): void;
}

export function useGlobalShortcuts({
  onSave,
  onQuickOpen,
  onCommandPalette,
  onEscape,
}: UseGlobalShortcutsProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Ignore key repeat while holding a key.
      if (event.repeat) {
        return;
      }

      const key = event.key.toLowerCase();
      const modifier = event.ctrlKey || event.metaKey;

      /*
       * Ctrl/Cmd + S
       */
      if (modifier && key === "s") {
        event.preventDefault();
        onSave();
        return;
      }

      /*
       * Ctrl/Cmd + P
       * Quick Open
       */
      if (
        modifier &&
        !event.shiftKey &&
        key === "p"
      ) {
        event.preventDefault();
        onQuickOpen?.();
        return;
      }

      /*
       * Ctrl/Cmd + Shift + P
       * Command Palette
       */
      if (
        modifier &&
        event.shiftKey &&
        key === "p"
      ) {
        event.preventDefault();
        onCommandPalette?.();
        return;
      }

      /*
       * Escape
       */
      if (key === "escape") {
        onEscape?.();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    onSave,
    onQuickOpen,
    onCommandPalette,
    onEscape,
  ]);
}