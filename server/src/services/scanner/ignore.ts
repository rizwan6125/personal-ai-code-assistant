const IGNORED_FOLDERS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  ".turbo",
  ".cache",
  "coverage",
]);

export function shouldIgnore(name: string): boolean {
  return IGNORED_FOLDERS.has(name);
}