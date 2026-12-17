import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import App from "./App";
import LanguageProvider from "./i18n/LanguageProvider";
import "./globals.css";

const rootElement = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
