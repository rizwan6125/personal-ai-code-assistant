import { useState } from "react";

import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import ActivityBar, {
  type Activity,
} from "../components/ActivityBar/ActivityBar";

import "./IDELayout.css";

interface IDELayoutProps {
  explorer: React.ReactNode;
  editor: React.ReactNode;
  ai?: React.ReactNode;

  bottomPanel?: React.ReactNode;
}

function IDELayout({
  explorer,
  editor,
  ai,
  bottomPanel,
}: IDELayoutProps) {
  const [activity, setActivity] =
    useState<Activity>("explorer");

  return (
    <div className="ide-shell">
      <ActivityBar
        active={activity}
        onChange={setActivity}
      />

      <PanelGroup
        direction="horizontal"
        className="ide-layout"
      >
        {/* Explorer */}
        <Panel
          defaultSize={18}
          minSize={15}
          maxSize={25}
        >
          <aside className="ide-sidebar">
            {renderSidebar(
              activity,
              explorer
            )}
          </aside>
        </Panel>

        <PanelResizeHandle className="resize-handle" />

        {/* Editor */}
        <Panel
  defaultSize={47}
  minSize={30}
>
  <PanelGroup direction="vertical">
    <Panel
      defaultSize={
        bottomPanel ? 75 : 100
      }
      minSize={30}
    >
      <main className="ide-editor">
        {editor}
      </main>
    </Panel>

    {bottomPanel && (
      <>
        <PanelResizeHandle className="resize-handle horizontal" />

        <Panel
          defaultSize={25}
          minSize={10}
          maxSize={50}
        >
          <section className="ide-bottom-panel">
            {bottomPanel}
          </section>
        </Panel>
      </>
    )}
  </PanelGroup>
</Panel>

        {ai && (
          <>
            <PanelResizeHandle className="resize-handle" />

            {/* AI Workspace */}
            <Panel
              defaultSize={35}
              minSize={25}
              maxSize={50}
            >
              <aside className="ide-ai">
                {ai}
              </aside>
            </Panel>
          </>
        )}
      </PanelGroup>
    </div>
  );
}

function renderSidebar(
  activity: Activity,
  explorer: React.ReactNode
) {
  switch (activity) {
    case "explorer":
      return explorer;

    case "search":
      return (
        <Placeholder title="Search" />
      );

    case "ai":
      return (
        <Placeholder title="AI Workspace" />
      );

    case "git":
      return (
        <Placeholder title="Source Control" />
      );

    case "settings":
      return (
        <Placeholder title="Settings" />
      );

    default:
      return explorer;
  }
}

function Placeholder({
  title,
}: {
  title: string;
}) {
  return (
    <div className="panel-placeholder">
      <h3>{title}</h3>

      <p>
        Coming soon...
      </p>
    </div>
  );
}

export default IDELayout;