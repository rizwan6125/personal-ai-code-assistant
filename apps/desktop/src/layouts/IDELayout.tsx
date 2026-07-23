import "./IDELayout.css";

interface IDELayoutProps {
  explorer: React.ReactNode;
  editor: React.ReactNode;
  ai?: React.ReactNode;
}

function IDELayout({
  explorer,
  editor,
  ai,
}: IDELayoutProps) {
  return (
    <div className="ide-layout">
      <aside className="ide-sidebar">
        {explorer}
      </aside>

      <main className="ide-editor">
        {editor}
      </main>

      {ai && (
        <aside className="ide-ai">
          {ai}
        </aside>
      )}
    </div>
  );
}

export default IDELayout;