export type AITab =
  | "chat"
  | "edit"
  | "explain"
  | "review"
  | "refactor"
  | "tests"
  | "docs";

interface TabItem {
  id: AITab;
  label: string;
}

const tabs: TabItem[] = [
  {
    id: "chat",
    label: "💬 Chat",
  },
  {
    id: "edit",
    label: "✏ Edit",
  },
  {
    id: "explain",
    label: "✨ Explain",
  },
  {
    id: "review",
    label: "🔍 Review",
  },
  {
    id: "refactor",
    label: "♻️ Refactor",
  },
  {
    id: "tests",
    label: "🧪 Tests",
  },
  {
    id: "docs",
    label: "📄 Docs",
  },
];

interface AITabBarProps {
  activeTab: AITab;

  onChange(tab: AITab): void;
}

export default function AITabBar({
  activeTab,
  onChange,
}: AITabBarProps) {
  return (
    <div className="ai-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={
            activeTab === tab.id
              ? "active"
              : ""
          }
          onClick={() =>
            onChange(tab.id)
          }
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}