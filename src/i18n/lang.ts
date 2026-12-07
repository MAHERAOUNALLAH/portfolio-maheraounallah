import { createContext, useContext } from "react";

/**
 * Bilingual site (English / French).
 *
 * - A translatable text is written `{ en: "...", fr: "..." }` (type `L`), right where the
 *   data lives (profile.ts, config.ts, constants/index.ts) or in `ui` below for interface words.
 * - A text that is the same in both languages (names, technologies) stays a plain string.
 * - Components read it with `const { t } = useLang(); t(text)`.
 */

export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];

/** A text in both languages. */
export type L = { en: string; fr: string };
/** Either a translated text or a text identical in both languages. */
export type Text = string | L;

export const tr = (text: Text, lang: Lang): string =>
  typeof text === "string" ? text : text[lang];

/** Every language version of a text (used to detect placeholders in all of them). */
export const allVersions = (text: Text): string[] =>
  typeof text === "string" ? [text] : [text.en, text.fr];

export const STORAGE_KEY = "lang";

/** Saved choice, otherwise the browser language (French → fr, anything else → en). */
export const initialLang = (): Lang => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    /* private mode: no storage */
  }
  return window.navigator.language?.toLowerCase().startsWith("fr")
    ? "fr"
    : "en";
};

type TLangContext = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: Text) => string;
};

export const LangContext = createContext<TLangContext>({
  lang: "en",
  setLang: () => {},
  t: (text) => tr(text, "en"),
});

export const useLang = () => useContext(LangContext);

/** Interface words used by the components. */
export const ui = {
  language: { en: "Language", fr: "Langue" },
  greeting: { en: "Hi, I'm", fr: "Je suis" },
  switchTo: { en: "Version française", fr: "English version" },
  openMenu: { en: "Open menu", fr: "Ouvrir le menu" },
  closeMenu: { en: "Close menu", fr: "Fermer le menu" },
  scrollToAbout: { en: "Scroll to About", fr: "Aller à « À propos »" },
  dragToRotate: { en: "Drag to rotate", fr: "Glissez pour faire pivoter" },
  interestCategories: {
    en: "Interest categories",
    fr: "Catégories de centres d'intérêt",
  },
  openPhoto: { en: "Open the photo larger", fr: "Agrandir la photo" },
  closeLightbox: { en: "Close", fr: "Fermer" },
  photoViewer: { en: "Photo viewer", fr: "Visionneuse de photos" },
  latestInternship: {
    en: "Latest internship — 2026",
    fr: "Dernier stage — 2026",
  },
  featuredInternship: {
    en: "Featured in my résumés — internship 2026",
    fr: "À retrouver dans mes CV — stage 2026",
  },
  technologies: { en: "Technologies", fr: "Technologies" },
  comingSoon: { en: "Coming soon", fr: "Bientôt" },
  preview: { en: "Preview", fr: "Aperçu" },
  download: { en: "Download", fr: "Télécharger" },
  checking: { en: "Checking…", fr: "Vérification…" },
  availableSoon: { en: "Available soon", fr: "Bientôt disponible" },
  send: { en: "Send", fr: "Envoyer" },
  sending: { en: "Sending...", fr: "Envoi..." },
  contactSubject: { en: "Portfolio contact", fr: "Contact portfolio" },
  sendSuccess: {
    en: "Thank you! I will get back to you as soon as possible.",
    fr: "Merci ! Je vous répondrai dès que possible.",
  },
  sendError: {
    en: "Something went wrong. You can also write to me at",
    fr: "Une erreur est survenue. Vous pouvez aussi m'écrire à",
  },
  watchVideoCv: { en: "Watch my video CV", fr: "Voir mon CV vidéo" },
  viewCertificate: { en: "View certificate", fr: "Voir le certificat" },
  credentialId: { en: "Credential ID", fr: "Identifiant" },
  opensInNewTab: {
    en: "(opens in a new tab)",
    fr: "(s'ouvre dans un nouvel onglet)",
  },
  builtWith: { en: "Tools", fr: "Outils" },
  viewSource: {
    en: "View source code on GitHub",
    fr: "Voir le code source sur GitHub",
  },
} satisfies Record<string, L>;
