/**
 * Maps a file extension to its programming language.
 */
const LANGUAGE_MAP: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TypeScript React",
  js: "JavaScript",
  jsx: "JavaScript React",

  json: "JSON",

  html: "HTML",
  css: "CSS",
  scss: "SCSS",

  md: "Markdown",

  yml: "YAML",
  yaml: "YAML",

  xml: "XML",

  sql: "SQL",

  sh: "Shell",
  bat: "Batch",

  c: "C",
  cpp: "C++",
  h: "C Header",
  hpp: "C++ Header",

  java: "Java",

  py: "Python",

  go: "Go",

  rs: "Rust",

  php: "PHP",

  rb: "Ruby",

  swift: "Swift",

  kt: "Kotlin",

  dart: "Dart",

  txt: "Plain Text",
};

/**
 * Detect the programming language from a file extension.
 */
export function detectLanguage(extension: string): string {
  const normalizedExtension = extension
    .replace(".", "")
    .toLowerCase();

  return LANGUAGE_MAP[normalizedExtension] ?? "Unknown";
}