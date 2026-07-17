import "./FileViewer.css";

interface FileViewerProps {
  fileName: string;
  content: string;
}

function FileViewer({ fileName, content }: FileViewerProps) {
  if (!fileName) {
    return (
      <div className="file-viewer empty">
        <p>Select a file from the Explorer</p>
      </div>
    );
  }

  return (
    <div className="file-viewer">
      <div className="file-header">
        <h3>{fileName}</h3>
      </div>

      <pre className="file-content">
        {content}
      </pre>
    </div>
  );
}

export default FileViewer;