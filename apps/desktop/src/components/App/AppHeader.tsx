import "./AppHeader.css";

interface AppHeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export default function AppHeader({
  theme,
  onToggleTheme,
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <h1>Personal AI Code Assistant</h1>

      <button
        className="theme-toggle"
        onClick={onToggleTheme}
        title={
          theme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode"
        }
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </header>
  );
}