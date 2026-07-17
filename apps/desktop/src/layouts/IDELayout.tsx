import "./IDELayout.css";

interface IDELayoutProps {
  explorer: React.ReactNode;
  editor: React.ReactNode;
}

function IDELayout({ explorer, editor }: IDELayoutProps) {
  return (
    <div className="ide-layout">
      <aside className="ide-sidebar">
        {explorer}
      </aside>

      <main className="ide-editor">
        {editor}
      </main>
    </div>
  );
}

export default IDELayout;