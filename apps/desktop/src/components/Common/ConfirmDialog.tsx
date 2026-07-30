import "./ConfirmDialog.css";

interface ConfirmDialogProps {
  open: boolean;

  title: string;
  message: string;

  confirmText?: string;
  destructiveText?: string;
  cancelText?: string;

  onConfirm(): void;
  onDestructive?(): void;
  onCancel(): void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "OK",
  destructiveText,
  cancelText = "Cancel",
  onConfirm,
  onDestructive,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="confirm-overlay">
      <div className="confirm-dialog">
        <h2>{title}</h2>

        <p>{message}</p>

        <div className="confirm-actions">
          <button onClick={onCancel}>
            {cancelText}
          </button>

          {onDestructive && (
            <button
              className="danger"
              onClick={onDestructive}
            >
              {destructiveText ?? "Don't Save"}
            </button>
          )}

          <button
            className="primary"
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}