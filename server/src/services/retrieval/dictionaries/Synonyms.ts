/**
 * Domain-specific synonyms used during keyword expansion.
 */
export const SYNONYMS: Record<string, string[]> = {
  authentication: [
    "auth",
    "login",
    "jwt",
    "passport",
    "middleware",
  ],

  authorization: [
    "auth",
    "permission",
    "role",
  ],

  login: [
    "signin",
    "auth",
  ],

  logout: [
    "signout",
    "auth",
  ],

  api: [
    "controller",
    "route",
    "endpoint",
  ],

  database: [
    "db",
    "sql",
    "sqlite",
    "postgres",
    "mongodb",
  ],

  config: [
    "configuration",
    "settings",
    "env",
  ],

  user: [
    "account",
    "profile",
  ],

  component: [
    "tsx",
    "jsx",
    "react",
  ],

  service: [
    "provider",
    "manager",
    "helper",
  ],
};