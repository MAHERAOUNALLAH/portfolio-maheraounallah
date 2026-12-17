import { renderToString } from "react-dom/server";

import App from "./App";
import LanguageProvider from "./i18n/LanguageProvider";

/** Deterministic French HTML used for the initial static document. */
export const render = () =>
  renderToString(
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
