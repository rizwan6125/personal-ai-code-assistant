import "./StatusBar.css";

interface StatusBarProps {
  status: string;
  theme: "light" | "dark";
  selectedFile?: string;
}

export default function StatusBar({
  status,
  theme,
  selectedFile,
}: StatusBarProps) {
  return (
    <footer className="app-statusbar">
      <span>
        {selectedFile
          ? `Opened: ${selectedFile}`
          : status}
      </span>

      <span>
        Theme:{" "}
        {theme === "dark"
          ? "🌙 Dark"
          : "☀️ Light"}
      </span>
    </footer>
  );
}