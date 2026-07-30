import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";

import { AICommandProvider } from "./context/AICommandContext";
import { ThemeProvider } from "./context/ThemeContext";

import "./styles/variables.css";
import "./styles/base.css";
import "./index.css";

createRoot(
  document.getElementById("root")!
).render(
  <StrictMode>
    <ThemeProvider>
      <AICommandProvider>
        <App />
      </AICommandProvider>
    </ThemeProvider>
  </StrictMode>
);