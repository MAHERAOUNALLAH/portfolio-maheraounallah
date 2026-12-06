/**
 * SOURCE UNIQUE de toutes les données personnelles du site.
 * Toute section (Hero, About, Experience, Documents, Au-delà du code) lit ici :
 * modifier une valeur ici la met à jour partout.
 *
 * Règle : aucune information inventée. Une donnée manquante est un placeholder
 * visible créé avec `todo()`, qui s'affiche "[À COMPLÉTER : ...]".
 */

export const PLACEHOLDER_PREFIX = "[À COMPLÉTER";
export const todo = (what: string) => `${PLACEHOLDER_PREFIX} : ${what}]`;
export const isPlaceholder = (value: string) =>
  value.includes(PLACEHOLDER_PREFIX);

/** Préfixe les fichiers de public/ avec la base Vite (fonctionne aussi en sous-dossier). */
const publicFile = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/* ------------------------------------------------------------------ */
/* Identité                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  firstName: "Maher",
  lastName: "Aounallah",
  fullName: "Maher Aounallah",
  email: "Aounallah.maher@yahoo.com",
  githubUrl: "https://github.com/MAHERAOUNALLAH",
  /** Accroche du Hero (2 lignes). */
  tagline: [
    "AI & computer vision developer,",
    "building web apps and 3D experiences",
  ],
  /** Courte présentation affichée sous l'accroche du Hero. */
  shortIntro:
    "Computer Science student at ISITCOM (University of Sousse) — AI, computer vision, React & Three.js.",
};

/** Vidéo de l'avatar 3D du Hero (fichiers dans public/videos/). */
export const avatarVideo = {
  webm: publicFile("videos/avatar-loop.webm"),
  mp4: publicFile("videos/avatar-loop.mp4"),
  poster: publicFile("videos/avatar-poster.webp"),
  label: `Avatar 3D de ${profile.firstName}`,
  width: 568,
  height: 590,
};

/* ------------------------------------------------------------------ */
/* Stage Dotcom 2025 — objet unique réutilisé par Experience, About    */
/* et Documents. Ne JAMAIS recopier ces textes ailleurs.               */
/* ------------------------------------------------------------------ */

// À VALIDER : données reprises du site existant. Confirmer le poste exact,
// les dates exactes (jour/mois), la liste complète des missions et des technologies.
export const dotcomInternship = {
  role: "Frontend & 3D Development Intern",
  company: "Dotcom",
  location: "Nabeul",
  period: "Jun 2025 - Aug 2025",
  missions: [
    "Contributed to a web application using React.js, building and optimising responsive user interfaces.",
    'Developed "The History of Tunisia", an interactive website on Tunisia\'s history and culture with 3D elements built in Three.js.',
  ],
  technologies: ["React.js", "Three.js"],
};

/* ------------------------------------------------------------------ */
/* Documents (fichiers dans public/docs/)                              */
/* Un fichier absent est détecté automatiquement et affiché "à venir". */
/* ------------------------------------------------------------------ */

export type TDocument = {
  id: string;
  title: string;
  description: string;
  kind: "pdf" | "video";
  /** Langue du document, affichée en badge. */
  lang?: string;
  url: string;
  /** Nom proposé au téléchargement. */
  downloadName: string;
};

export const documents: TDocument[] = [
  {
    id: "cv-europass-fr",
    title: "Europass CV",
    description: "Standard European format.",
    kind: "pdf",
    lang: "FR",
    url: publicFile("docs/cv-europass-fr.pdf"),
    downloadName: `CV-Europass-FR-${profile.firstName}-${profile.lastName}.pdf`,
  },
  {
    id: "cv-europass-en",
    title: "Europass CV",
    description: "Standard European format.",
    kind: "pdf",
    lang: "EN",
    url: publicFile("docs/cv-europass-en.pdf"),
    downloadName: `CV-Europass-EN-${profile.firstName}-${profile.lastName}.pdf`,
  },
  {
    id: "cv-classique",
    title: "Résumé",
    description: "Classic one-page format.",
    kind: "pdf",
    url: publicFile("docs/cv-classique.pdf"),
    downloadName: `CV-${profile.firstName}-${profile.lastName}.pdf`,
  },
  {
    id: "cv-video",
    title: "Video résumé",
    description: "A short video introduction.",
    kind: "video",
    url: publicFile("docs/cv-video.mp4"),
    downloadName: `CV-video-${profile.firstName}-${profile.lastName}.mp4`,
  },
  {
    id: "lettre-motivation",
    title: "Cover letter",
    description: "Motivation letter.",
    kind: "pdf",
    url: publicFile("docs/lettre-motivation.pdf"),
    downloadName: `Lettre-motivation-${profile.firstName}-${profile.lastName}.pdf`,
  },
];

/* ------------------------------------------------------------------ */
/* Au-delà du code — preuves concrètes (photos dans public/photos/)    */
/* ------------------------------------------------------------------ */

export type TProof = {
  id: string;
  /** Étape du parcours (affichée au-dessus de la carte). */
  stage: string;
  photo: string;
  photoAlt: string;
  skill: string;
  fact: string;
  /** true = texte non définitif, badge "À valider" affiché. */
  toValidate: boolean;
};

export const proofs: TProof[] = [
  {
    id: "enfance",
    stage: "Childhood",
    photo: publicFile("photos/enfance.jpg"),
    photoAlt: `${profile.firstName} as a child`,
    skill: todo("compétence illustrée par la photo d'enfance"),
    fact: todo("fait précis lié à l'enfance"),
    toValidate: false,
  },
  {
    id: "ferme",
    stage: "Countryside & farm",
    photo: publicFile("photos/ferme.jpg"),
    photoAlt: `${profile.firstName} in the countryside`,
    // À VALIDER : compétence et fait de la carte "ferme"
    skill: todo("compétence illustrée par la ferme"),
    fact: todo("fait précis lié à la campagne / la ferme"),
    toValidate: true,
  },
  {
    id: "mer",
    stage: "The sea",
    photo: publicFile("photos/mer.jpg"),
    photoAlt: `${profile.firstName} by the sea`,
    skill: todo("compétence illustrée par la mer"),
    fact: todo("fait précis lié à la mer"),
    toValidate: false,
  },
  {
    id: "batterie",
    stage: "Music & drums",
    photo: publicFile("photos/batterie.jpg"),
    photoAlt: `${profile.firstName} playing the drums`,
    // À VALIDER : compétence et fait de la carte "batterie"
    skill: todo("compétence illustrée par la batterie"),
    fact: todo("fait précis lié à la musique / la batterie"),
    toValidate: true,
  },
  {
    id: "hackathon",
    stage: "Hackathon",
    photo: publicFile("photos/hackathon.jpg"),
    photoAlt: `${profile.firstName} at a hackathon`,
    skill: todo("compétence illustrée par le hackathon"),
    fact: todo("fait précis lié au hackathon"),
    toValidate: false,
  },
  {
    id: "pitch",
    stage: "Pitch",
    photo: publicFile("photos/pitch.jpg"),
    photoAlt: `${profile.firstName} pitching a project`,
    // À VALIDER : compétence et fait de la carte "pitch"
    skill: todo("compétence illustrée par le pitch"),
    fact: todo("fait précis lié au pitch"),
    toValidate: true,
  },
];
