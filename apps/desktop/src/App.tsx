import { useEffect, useState } from "react";

import Explorer from "./components/Explorer/Explorer";
import EditorWorkspace from "./components/Editor/EditorWorkspace";
import AIPanel from "./components/AI/AIPanel";
import ConfirmDialog from "./components/Common/ConfirmDialog";

import AppHeader from "./components/App/AppHeader";
import AppToolbar from "./components/App/AppToolbar";
import SearchPanel from "./components/App/SearchPanel";
import StatusBar from "./components/App/StatusBar";

import CommandPalette from "./components/CommandPalette/CommandPalette";

import IDELayout from "./layouts/IDELayout";

import { useWorkspace } from "./hooks/useWorkspace";
import { useEditor } from "./hooks/useEditor";
import { useTheme } from "./context/ThemeContext";

import { useSearch } from "./hooks/useSearch";
import { useFileActions } from "./hooks/useFileActions";
import { useGlobalShortcuts } from "./hooks/useGlobalShortcuts";
import { useAppCommands } from "./hooks/useAppCommands";
import { useCommandPalette } from "./hooks/useCommandPalette";

import QuickOpen from "./components/QuickOpen/QuickOpen";
import { useQuickOpen } from "./hooks/useQuickOpen";

import BottomPanel from "./components/BottomPanel/BottomPanel";

import { useDiagnostics } from "./hooks/useDiagnostics";

import { useEditorNavigation } from "./hooks/useEditorNavigation";

import { findFileNode } from "./utils/findFileNode";

import {
  setDefinitionHandler,
  clearDefinitionHandler,
} from "./editor/events";

import { LanguageServiceManager } from "./editor/LanguageServiceManager";

import "./App.css";

function App() {
  const { theme, toggleTheme } =
    useTheme();

  const {
    open: commandPaletteOpen,
    setOpen: setCommandPaletteOpen,
  } = useCommandPalette();

  const {
    projectPath,
    setProjectPath,
    tree,
    loading,
    status,
    error,
    scan,
    setStatus,
    setError,
  } = useWorkspace();

  const {
  tabs,
  activeTabIndex,
  openTab,
  closeTab,
  selectTab,
  selectFile,
  setContent,
  getContent,
  applyContent,
  markSaved,
  clearTabs,
} = useEditor();

  const selectedFile =
    activeTabIndex >= 0
      ? tabs[activeTabIndex].file
      : null;

  const fileContent =
    activeTabIndex >= 0
      ? tabs[activeTabIndex].content
      : "";

  const {
    results: searchResults,
    search: handleSearch,
    clear: clearSearch,
  } = useSearch();

  const {
    openFile: handleFileClick,
    openSearchResult:
      handleSearchResultClick,
    saveCurrentFile,
    applyPreview:
      handleApplyPreview,
  } = useFileActions({
    selectedFile,
    getContent,
    markSaved,
    openTab,
    applyContent,
    setStatus,
    setError,
  });

  const quickOpen = useQuickOpen({
    tree,
    onOpen: handleFileClick,
  });

  const [
    confirmOpen,
    setConfirmOpen,
  ] = useState(false);

  const [
    pendingCloseTab,
    setPendingCloseTab,
  ] = useState<number | null>(
    null
  );

async function handleScan() {
  await scan();

  clearTabs();

  clearSearch();

  quickOpen.setOpen(false);
}

function handleCloseTab(index: number) {
  const tab = tabs[index];

  if (!tab) {
    return;
  }

  if (!tab.dirty) {
    closeTab(index);
    return;
  }

  setPendingCloseTab(index);
  setConfirmOpen(true);
}

async function handleSaveAndClose() {
  const saved = await saveCurrentFile();

  if (saved && pendingCloseTab !== null) {
    closeTab(pendingCloseTab);
  }

  setPendingCloseTab(null);
  setConfirmOpen(false);
}

function handleDiscardAndClose() {
  if (pendingCloseTab !== null) {
    closeTab(pendingCloseTab);
  }

  setPendingCloseTab(null);
  setConfirmOpen(false);
}

function handleCancelClose() {
  setPendingCloseTab(null);
  setConfirmOpen(false);
}

useGlobalShortcuts({
  onSave: () => {
    void saveCurrentFile();
  },

  onQuickOpen: () => {
  setCommandPaletteOpen(false);
  quickOpen.setOpen(true);
},

onCommandPalette: () => {
  quickOpen.setOpen(false);
  setCommandPaletteOpen(true);
},

  onEscape: () => {
  if (quickOpen.open) {
    quickOpen.setOpen(false);
    return;
  }

  if (commandPaletteOpen) {
    setCommandPaletteOpen(false);
  }
},
});

const {
  diagnostics,
  updateDiagnostics,
} = useDiagnostics();

const navigation = useEditorNavigation();

useEffect(() => {
  console.log("====================================");
  console.log("APP projectPath:", projectPath);
  console.log("====================================");

  LanguageServiceManager.getInstance().configure({
    projectPath,
  });
}, [projectPath]);

useEffect(() => {
  setDefinitionHandler(async (definition) => {

    console.log("================================");
console.log("APP HANDLER");
console.log(definition);
console.log("================================");

    if (!tree) {
      return;
    }

console.log("================================");
console.log("Definition:", definition);
console.log("relativePath:", definition.relativePath);

    const node = findFileNode(
      tree,
      definition.relativePath
    );

console.log("Found node:", node);
console.log("================================");

    if (!node) {
      return;
    }

    const existingTab = tabs.find(
      (tab) =>
        tab.file.relativePath ===
        node.relativePath
    );

    
    if (!existingTab) {

      console.log("OPENING FILE");
      await handleFileClick(node);

      console.log("After handleFileClick()");

console.log("active:", activeTabIndex);
    } else {

      console.log("SELECT TAB");
      selectFile(existingTab.file.path);
    }

    await navigation.waitForEditor(
      node.relativePath
    );

    console.log("MOVE CURSOR");
    navigation.goToOffset({
      filePath: node.relativePath,
      offset: definition.textSpan.start,
    });
  });

  return () => {
    clearDefinitionHandler();
  };
}, [
  tree,
  navigation,
  tabs,
  activeTabIndex,
  handleFileClick,
  selectFile,
]);

const commands = useAppCommands({
  activeTabIndex,

  onSave: () => {
    void saveCurrentFile();
  },

  onScan: () => {
    void handleScan();
  },

  onToggleTheme: toggleTheme,

  onCloseTab: handleCloseTab,

  onReview: () => {
    console.log("AI Review");
  },

  onRefactor: () => {
    console.log("AI Refactor");
  },
});

console.log("selectedFile =", selectedFile);
console.log("selectedFile.path =", selectedFile?.path);

return (
  <div className="app">
    <AppHeader
      theme={theme}
      onToggleTheme={toggleTheme}
    />

    <AppToolbar
      projectPath={projectPath}
      loading={loading}
      onProjectPathChange={
        setProjectPath
      }
      onScan={() => {
        void handleScan();
      }}
    />

    <SearchPanel
      results={searchResults}
      onSearch={handleSearch}
      onSelect={
        handleSearchResultClick
      }
    />

    <main className="app-content">
      {error && <p>{error}</p>}

      {tree && (
        <IDELayout
          explorer={
            <Explorer
              tree={tree}
              selectedFile={
                selectedFile
              }
              onFileClick={
                handleFileClick
              }
            />
          }
          editor={
            <EditorWorkspace
  tabs={tabs}
  activeTabIndex={activeTabIndex}
  onSelectTab={selectTab}
  onCloseTab={handleCloseTab}
  fileName={selectedFile?.name ?? ""}
  filePath={selectedFile?.path ?? ""}
  relativePath={selectedFile?.relativePath ?? ""}
  content={fileContent}
  readOnly={false}
  onContentChange={setContent}
  onDiagnosticsChange={updateDiagnostics}
  navigation={navigation}
  onSave={() => {
    void saveCurrentFile();
  }}
/>
          }
          ai={
            <AIPanel
              projectPath={
                projectPath
              }
              currentFile={
                selectedFile
                  ? {
                      path:
                        selectedFile.path,
                      name:
                        selectedFile.name,
                      content:
                        fileContent,
                    }
                  : undefined
              }
              onApplyPreview={
                handleApplyPreview }
            />
          }

          bottomPanel={
  <BottomPanel
    diagnostics={diagnostics}
    onSelectDiagnostic={async (
      diagnostic
    ) => {
      const existingTab = tabs.find(
        (tab) =>
          tab.file.relativePath ===
          diagnostic.relativePath
      );

      if (existingTab) {
        selectFile(existingTab.file.path);

        navigation.goToLocation({
          filePath:
            diagnostic.relativePath,
          line: diagnostic.line,
          column: diagnostic.column,
        });

        return;
      }

      if (!tree) {
        return;
      }

      const node = findFileNode(
        tree,
        diagnostic.relativePath
      );

      if (!node) {
        return;
      }

      await handleFileClick(node);

await navigation.waitForEditor(
  node.relativePath
);

navigation.goToLocation({
  filePath: node.relativePath,
  line: diagnostic.line,
  column: diagnostic.column,
});
    }}
  />
}
        />
      )}
    </main>

    <StatusBar
      status={status}
      theme={theme}
      selectedFile={
        selectedFile?.relativePath
      }
    />

      <ConfirmDialog
        open={confirmOpen}
        title="Unsaved Changes"
        message="Do you want to save changes before closing this file?"
        confirmText="Save"
        destructiveText="Don't Save"
        cancelText="Cancel"
        onConfirm={handleSaveAndClose}
        onDestructive={handleDiscardAndClose}
        onCancel={handleCancelClose}
      />

      <QuickOpen
  open={quickOpen.open}
  query={quickOpen.query}
  filtered={quickOpen.filtered}
  selectedIndex={
    quickOpen.selectedIndex
  }
  onClose={() =>
    quickOpen.setOpen(false)
  }
  onQueryChange={
    quickOpen.setQuery
  }
  onSelectedIndexChange={
    quickOpen.setSelectedIndex
  }
  onExecute={
    quickOpen.executeSelected
  }
/>

      <CommandPalette
        open={commandPaletteOpen}
        commands={commands}
        onClose={() =>
          setCommandPaletteOpen(false)
        }
      />
    </div>
  );
}

export default App;