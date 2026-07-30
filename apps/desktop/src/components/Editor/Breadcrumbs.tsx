import "./Breadcrumbs.css";

import FileIcon from "../Common/FileIcon";
import { FileType } from "@personal-ai/shared";

interface BreadcrumbsProps {
  relativePath?: string;
}

export default function Breadcrumbs({
  relativePath,
}: BreadcrumbsProps) {
  if (!relativePath) {
    return null;
  }

  const parts = relativePath.split("/");

  return (
    <nav
      className="breadcrumbs"
      aria-label="Breadcrumb"
    >
      {parts.map((part, index) => {
        const isLast = index === parts.length - 1;

        return (
          <div
            key={`${part}-${index}`}
            className="breadcrumb-item"
          >
            <FileIcon
              file={{
                name: part,
                type: isLast
                  ? FileType.FILE
                  : FileType.DIRECTORY,
              }}
              size={14}
            />

            <span>{part}</span>

            {!isLast && (
              <span className="breadcrumb-separator">
                &gt;
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}