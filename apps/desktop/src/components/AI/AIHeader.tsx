interface AIHeaderProps {
  title?: string;
}

export default function AIHeader({
  title = "🤖 AI Workspace",
}: AIHeaderProps) {
  return (
    <div className="ai-panel-header">
      <h2>{title}</h2>
    </div>
  );
}