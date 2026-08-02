export interface ExplainButtonProps {
  code: string;

  filename?: string;

  loading?: boolean;

  disabled?: boolean;

  onExplain(
    code: string,
    filename?: string
  ): Promise<void> | void;
}

export function ExplainButton({
  code,
  filename,
  loading = false,
  disabled = false,
  onExplain,
}: ExplainButtonProps) {
  const handleClick = async () => {
    await onExplain(
      code,
      filename
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={
        loading ||
        disabled ||
        !code.trim()
      }
    >
      {loading
        ? "Explaining..."
        : "✨ Explain"}
    </button>
  );
}