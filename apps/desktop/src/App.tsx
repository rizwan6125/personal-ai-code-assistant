import { useState } from "react";

import Explorer from "./components/Explorer/Explorer";
import FileViewer from "./components/Editor/FileViewer";
import SearchBar from "./components/Search/SearchBar";
import SearchResults from "./components/Search/SearchResults";
import AIChat from "./components/AI/AIChat";
import IDELayout from "./layouts/IDELayout";

import {
  readFile,
  scanProject,
  indexProject,
  searchFiles,
} from "./services/api";

import { FileType } from "@personal-ai/shared";
import type {
  FileNode,
  SearchResult,
} from "@personal-ai/shared";

import "./App.css";

function App() {
  const [projectPath, setProjectPath] = useState("");

  const [tree, setTree] = useState<FileNode | null>(
    null
  );

  const [selectedFile, setSelectedFile] =
    useState<FileNode | null>(null);

  const [fileContent, setFileContent] =
    useState("");

  const [searchResults, setSearchResults] =
    useState<SearchResult[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [status, setStatus] =
    useState("Ready");

  const [error, setError] = useState("");

  async function handleScan() {
  console.log("Scanning project:", projectPath);

  if (!projectPath.trim()) return;

    try {
      setLoading(true);
      setError("");

      setStatus("Scanning project...");

      const tree = await scanProject(projectPath);

      setStatus("Indexing project...");

      await indexProject(projectPath);

      setTree(tree);

      setStatus("AI Ready ✅");

      // Reset editor
      setSelectedFile(null);
      setFileContent("");

      // Clear previous search results
      setSearchResults([]);
    } catch (err) {
      console.error(err);

      setError("Failed to scan project.");
      setStatus("Failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleFileClick(
    node: FileNode
  ) {
    try {
      const result = await readFile(node.path);

      setSelectedFile(node);
      setFileContent(result.content);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleSearch(query: string) {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await searchFiles(query);

      setSearchResults(results);
    } catch (err) {
      console.error(err);
    }
  }

  /**
   * Opens a file selected from the search results.
   */
  async function handleSearchResultClick(
    result: SearchResult
  ) {
    try {
      const response = await readFile(result.path);

      const node: FileNode = {
        name: result.name,
        path: result.path,
        relativePath: result.relativePath,
        type: FileType.FILE,
      };

      setSelectedFile(node);
      setFileContent(response.content);
    } catch (err) {
      console.error(err);
    }
  }

  console.log("App projectPath:", projectPath);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Personal AI Code Assistant</h1>
      </header>

      <div className="app-toolbar">
        <input
          type="text"
          placeholder="Enter project path..."
          value={projectPath}
          onChange={(e) =>
            setProjectPath(e.target.value)
          }
        />

        <button
          onClick={handleScan}
          disabled={loading}
        >
          {loading ? "Scanning..." : "Scan"}
        </button>
      </div>

      {/* Search */}
      <div className="search-panel">
        <SearchBar onSearch={handleSearch} />

        <SearchResults
          results={searchResults}
          onSelect={handleSearchResultClick}
        />
      </div>

      <main className="app-content">
        {error && <p>{error}</p>}

        {tree && (
          <IDELayout
  explorer={
    <Explorer
      tree={tree}
      onFileClick={handleFileClick}
      selectedFile={selectedFile}
    />
  }
  editor={
    <FileViewer
      fileName={selectedFile?.name ?? ""}
      content={fileContent}
    />
  }
  ai={
  <AIChat
    projectPath={projectPath}
    currentFile={
      selectedFile
        ? {
            path: selectedFile.path,
            name: selectedFile.name,
            content: fileContent,
          }
        : undefined
    }
  />
}
/>
        )}
      </main>

      <footer className="app-statusbar">
        <span>
          {selectedFile
            ? `Opened: ${selectedFile.relativePath}`
            : status}
        </span>

        <span>Phase 10.5</span>
      </footer>
    </div>
  );
}

export default App;