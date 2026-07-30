import { useCallback, useState } from "react";

export function useCommandPalette() {
  const [open, setOpen] = useState(false);

  const openPalette = useCallback(() => {
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
  }, []);

  const togglePalette = useCallback(() => {
    setOpen((previous) => !previous);
  }, []);

  return {
    open,
    setOpen,

    openPalette,
    closePalette,
    togglePalette,
  };
}