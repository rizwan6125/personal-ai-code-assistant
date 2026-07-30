import {
  Bot,
  FolderOpen,
  GitBranch,
  Search,
  Settings,
} from "lucide-react";

import "./ActivityBar.css";

export type Activity =
  | "explorer"
  | "search"
  | "ai"
  | "git"
  | "settings";

interface ActivityBarProps {
  active: Activity;
  onChange(activity: Activity): void;
}

export default function ActivityBar({
  active,
  onChange,
}: ActivityBarProps) {
  return (
    <nav
      className="activity-bar"
      aria-label="Primary navigation"
    >
      <ActivityButton
        active={active === "explorer"}
        icon={<FolderOpen size={20} />}
        label="Explorer"
        onClick={() => onChange("explorer")}
      />

      <ActivityButton
        active={active === "search"}
        icon={<Search size={20} />}
        label="Search"
        onClick={() => onChange("search")}
      />

      <ActivityButton
        active={active === "ai"}
        icon={<Bot size={20} />}
        label="AI Assistant"
        onClick={() => onChange("ai")}
      />

      <div className="activity-spacer" />

      <ActivityButton
        active={active === "git"}
        icon={<GitBranch size={20} />}
        label="Git"
        onClick={() => onChange("git")}
      />

      <ActivityButton
        active={active === "settings"}
        icon={<Settings size={20} />}
        label="Settings"
        onClick={() => onChange("settings")}
      />
    </nav>
  );
}

interface ActivityButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick(): void;
}

function ActivityButton({
  active,
  icon,
  label,
  onClick,
}: ActivityButtonProps) {
  return (
    <button
      type="button"
      className={`activity-button ${
        active ? "active" : ""
      }`}
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
    >
      {icon}
    </button>
  );
}