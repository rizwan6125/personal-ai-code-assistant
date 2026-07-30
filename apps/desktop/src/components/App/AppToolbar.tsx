import "./AppToolbar.css";

interface AppToolbarProps {
  projectPath: string;
  loading: boolean;
  onProjectPathChange: (value: string) => void;
  onScan: () => void;
}

export default function AppToolbar({
  projectPath,
  loading,
  onProjectPathChange,
  onScan,
}: AppToolbarProps) {
  return (
    <div className="app-toolbar">
      <input
        type="text"
        placeholder="Enter project path..."
        value={projectPath}
        onChange={(e) =>
          onProjectPathChange(e.target.value)
        }
      />

      <button
        onClick={onScan}
        disabled={loading}
      >
        {loading
          ? "Scanning..."
          : "Scan"}
      </button>
    </div>
  );
}