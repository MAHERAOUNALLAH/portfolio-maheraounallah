/**
 * SOURCE UNIQUE de toutes les données personnelles du site.
 * Toute section (Hero, About, Experience, Certifications, Activities, Creative work,
 * Interests, Documents) lit ici :
 * modifier une valeur ici la met à jour partout.
 *
 * Règle : aucune information inventée. Une donnée manquante est un placeholder
 * visible créé avec `todo()`, qui s'affiche "[À COMPLÉTER : ...]".
 *
 * Site bilingue : un texte traduisible s'écrit `{ en: "...", fr: "..." }` (voir src/i18n/lang.ts).
 */

import type { L, Text } from "../i18n/lang";
import { allVersions, ui } from "../i18n/lang";

export const PLACEHOLDER_PREFIX = "[À COMPLÉTER";
export const todo = (what: string) => `${PLACEHOLDER_PREFIX} : ${what}]`;
/** true si le texte (dans l'une ou l'autre langue) est encore un placeholder. */
export const isPlaceholder = (value: Text) =>
  allVersions(value).some((v) => v.includes(PLACEHOLDER_PREFIX));

/** Préfixe les fichiers de public/ avec la base Vite (fonctionne aussi en sous-dossier). */
const publicFile = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/**
 * Brouillons : en local (`npm run dev`) tout s'affiche, placeholders compris, pour voir
 * ce qu'il reste à remplir. Sur le site publié (`npm run build`), une carte incomplète
 * (texte "[À COMPLÉTER…]" ou fichier absent de public/) est masquée, et une section
 * vide disparaît avec son lien dans le menu.
 */
export const SHOW_DRAFTS = import.meta.env.DEV;

/**
 * Champ secondaire (date, rôle…) : affiché tel quel en local ; sur le site publié,
 * null s'il est encore un placeholder, pour masquer seulement ce champ et garder la carte.
 */
export const draftField = (value: Text): Text | null =>
  SHOW_DRAFTS || !isPlaceholder(value) ? value : null;

/** Un lien de carte (certificat, code source…). */
export type TLink = { label: L; url: string };

/** Lien affichable : en local toujours ; en ligne seulement si l'URL est réelle et le fichier présent. */
const isLinkReady = (link: TLink) =>
  !isPlaceholder(link.url) &&
  (/^https?:\/\//.test(link.url) || publicFileExists(link.url));
export const visibleLinks = (links: TLink[] = []) =>
  SHOW_DRAFTS ? links : links.filter(isLinkReady);

const publicFiles = new Set(__PUBLIC_FILES__);
/**
 * true si le fichier existe dans public/ (dossiers listés dans vite.config.js :
 * docs, photos, videos, certificates, activities, creative).
 */
export const publicFileExists = (url: string) =>
  publicFiles.has(url.slice(import.meta.env.BASE_URL.length));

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
    {
      en: "AI & computer vision developer,",
      fr: "IA & vision par ordinateur,",
    },
    {
      en: "building web apps and 3D experiences",
      fr: "applications web et expériences 3D",
    },
  ] as L[],
  /** Courte présentation affichée sous l'accroche du Hero. */
  shortIntro: {
    en: "Computer Science student at ISITCOM (University of Sousse) — AI, computer vision, React & Three.js.",
    fr: "En licence d'informatique à l'ISITCOM (Université de Sousse) — IA, vision par ordinateur, React & Three.js.",
  } as L,
};

/**
 * Avatar 3D du Hero : la vidéo "turntable" (un tour complet) découpée en images
 * détourées, rangées dans des planches (sprite sheets) dans public/avatar/.
 * Générées par scripts/build-avatar-360.py — relancer le script si la vidéo change.
 */
export const avatar360 = {
  sheets: [0, 1, 2, 3].map((i) => publicFile(`avatar/sheet-${i}.webp`)),
  poster: publicFile("avatar/poster.webp"),
  /** nombre total d'images pour 360° */
  frames: 100,
  /** images par planche, en colonnes × lignes */
  cols: 5,
  rows: 5,
  /** taille d'une image en px */
  frameWidth: 467,
  frameHeight: 455,
  label: {
    en: `3D avatar of ${profile.firstName} — drag to rotate`,
    fr: `Avatar 3D de ${profile.firstName} — glissez pour le faire pivoter`,
  } as L,
};

/* ------------------------------------------------------------------ */
/* Stage Dotcom 2025 — objet unique réutilisé par la timeline         */
/* Experience. Ne JAMAIS recopier ces textes ailleurs.                 */
/* ------------------------------------------------------------------ */

// À VALIDER : données reprises du site existant. Confirmer le poste exact,
// les dates exactes (jour/mois), la liste complète des missions et des technologies.
export const dotcomInternship = {
  role: {
    en: "Frontend & 3D Development Intern",
    fr: "Stagiaire en développement frontend & 3D",
  } as L,
  company: "Dotcom",
  location: "Nabeul",
  period: { en: "Jun 2025 - Aug 2025", fr: "juin 2025 - août 2025" } as L,
  missions: [
    {
      en: "Contributed to a web application using React.js, building and optimising responsive user interfaces.",
      fr: "Contribution à une application web en React.js : création et optimisation d'interfaces utilisateur responsives.",
    },
    {
      en: 'Developed "The History of Tunisia", an interactive website on Tunisia\'s history and culture with 3D elements built in Three.js.',
      fr: "Développement de « The History of Tunisia », un site interactif sur l'histoire et la culture de la Tunisie, avec des éléments 3D réalisés en Three.js.",
    },
  ] as L[],
  technologies: ["React.js", "Three.js"],
};

/* ------------------------------------------------------------------ */
/* Stage Devoteam 2026 (dernier stage) — objet unique réutilisé par    */
/* Experience, About et Documents. Ne JAMAIS recopier ces textes.      */
/* ------------------------------------------------------------------ */

// Missions reprises telles quelles de l'entrée Devoteam de la timeline Experience.
export const devoteamInternship = {
  role: { en: "AI Developer Intern", fr: "Stage — Développement IA" } as L,
  company: "Devoteam Tunisia",
  location: "Tunis",
  period: { en: "Jun 2026 - Aug 2026", fr: "juin 2026 - août 2026" } as L,
  missions: [
    {
      en: "Designed and developed Medix, an intelligent conversational assistant automating patient reception for the GynTunis fertility clinic.",
      fr: "Conception et développement de Medix, un assistant conversationnel intelligent qui automatise l'accueil des patientes de la clinique de fertilité GynTunis.",
    },
    {
      en: "Built a Python (Flask) backend with an LLM integrated through RAG (vector embeddings).",
      fr: "Backend Python (Flask) avec un LLM intégré par RAG (embeddings vectoriels).",
    },
    {
      en: "PostgreSQL database with anonymisation of sensitive patient data.",
      fr: "Base de données PostgreSQL avec anonymisation des données sensibles des patientes.",
    },
    {
      en: "Automated OCR extraction from medical documents and integrated third-party APIs (Twilio, OpenRouter, SMTP).",
      fr: "Extraction OCR automatisée des documents médicaux et intégration d'API tierces (Twilio, OpenRouter, SMTP).",
    },
    {
      en: "Worked directly with the client to analyse their needs.",
      fr: "Travail direct avec le client pour analyser ses besoins.",
    },
  ] as L[],
  technologies: [
    "Python",
    "Flask",
    "LLM",
    "RAG",
    "PostgreSQL",
    "OCR",
    "Twilio",
    "OpenRouter",
  ],
};

/* ------------------------------------------------------------------ */
/* Documents (fichiers dans public/docs/)                              */
/* Un fichier absent est détecté automatiquement et affiché "à venir". */
/* ------------------------------------------------------------------ */

export type TDocument = {
  id: string;
  title: L;
  description: L;
  kind: "pdf" | "video";
  /** Langue du document, affichée en badge. */
  lang?: string;
  url: string;
  /** Nom proposé au téléchargement. */
  downloadName: string;
  /** Vidéo : image affichée avant la lecture. */
  poster?: string;
};

const documents: TDocument[] = [
  {
    id: "cv-europass-fr",
    title: { en: "Europass CV", fr: "CV Europass" },
    description: {
      en: "Standard European format.",
      fr: "Format européen standard.",
    },
    kind: "pdf",
    lang: "FR",
    url: publicFile("docs/cv-europass-fr.pdf"),
    downloadName: `CV-Europass-FR-${profile.firstName}-${profile.lastName}.pdf`,
  },
  {
    id: "cv-europass-en",
    title: { en: "Europass CV", fr: "CV Europass" },
    description: {
      en: "Standard European format.",
      fr: "Format européen standard.",
    },
    kind: "pdf",
    lang: "EN",
    url: publicFile("docs/cv-europass-en.pdf"),
    downloadName: `CV-Europass-EN-${profile.firstName}-${profile.lastName}.pdf`,
  },
  {
    id: "cv-classique",
    title: { en: "Résumé", fr: "CV" },
    description: {
      en: "Classic one-page format.",
      fr: "Format classique d'une page.",
    },
    kind: "pdf",
    url: publicFile("docs/cv-classique.pdf"),
    downloadName: `CV-${profile.firstName}-${profile.lastName}.pdf`,
  },
  {
    id: "cv-video",
    title: { en: "Video résumé", fr: "CV vidéo" },
    description: {
      en: "A short video introduction.",
      fr: "Une courte présentation en vidéo.",
    },
    kind: "video",
    url: publicFile("docs/cv-video.mp4"),
    poster: publicFile("docs/cv-video-poster.webp"),
    downloadName: `CV-video-${profile.firstName}-${profile.lastName}.mp4`,
  },
  {
    id: "lettre-motivation",
    title: { en: "Cover letter", fr: "Lettre de motivation" },
    description: { en: "Motivation letter.", fr: "Ma lettre de motivation." },
    kind: "pdf",
    url: publicFile("docs/lettre-motivation.pdf"),
    downloadName: `Lettre-motivation-${profile.firstName}-${profile.lastName}.pdf`,
  },
];

/* ------------------------------------------------------------------ */
/* Centres d'intérêt (section "Interests", id "beyond")                */
/* Photos dans public/photos/, vidéos dans public/videos/.             */
/* ------------------------------------------------------------------ */

export type TPhoto = {
  src: string;
  alt: L;
  caption: L;
  /** CSS object-position, pour garder le visage dans le cadre (défaut : center). */
  position?: string;
  /** Photo verticale : affichée en 3:4 au lieu de 3:2 (défaut : paysage). */
  portrait?: boolean;
};

export type TVideo = {
  src: string;
  /** Image affichée avant la lecture (évite de télécharger la vidéo tant qu'on ne clique pas). */
  poster: string;
  caption: L;
  /** Largeur / hauteur en px de la vidéo (pour réserver la place). */
  width: number;
  height: number;
};

export type TInterest = {
  id: string;
  label: L;
  intro: L;
  photos: TPhoto[];
  videos?: TVideo[];
};

const interests: TInterest[] = [
  {
    id: "agriculture",
    label: { en: "Agriculture", fr: "Agriculture" },
    intro: {
      en: "I grew up in the countryside, among olive trees and farm animals, learning by doing. Farm life and riding never left me.",
      fr: "J'ai grandi à la campagne, entre les oliviers et les animaux de la ferme, en apprenant par la pratique. La vie à la ferme et l'équitation font toujours partie de moi.",
    },
    photos: [
      {
        src: publicFile("photos/enfance.webp"),
        alt: {
          en: `${profile.firstName} as a child, riding a donkey in a field with olive trees`,
          fr: `${profile.firstName} enfant, sur un âne dans un champ d'oliviers`,
        },
        caption: {
          en: "Childhood, in the olive fields",
          fr: "L'enfance, dans les oliveraies",
        },
        position: "center top",
      },
      {
        src: publicFile("photos/ferme.webp"),
        alt: {
          en: `${profile.firstName} riding a horse along a path lined with prickly pear cacti`,
          fr: `${profile.firstName} à cheval sur un chemin bordé de figuiers de Barbarie`,
        },
        caption: {
          en: "Riding, among the prickly pears",
          fr: "À cheval, entre les figuiers de Barbarie",
        },
        position: "center top",
      },
    ],
  },
  {
    id: "travel",
    label: { en: "Travel", fr: "Voyage" },
    intro: {
      en: "Passionate about travel and discovering new places.",
      fr: "Une passion pour les voyages et la découverte de nouveaux lieux.",
    },
    photos: [
      {
        src: publicFile("photos/voyage.webp"),
        alt: {
          en: `${profile.firstName} taking a selfie in the cockpit of an airliner`,
          fr: `${profile.firstName} en selfie dans le cockpit d'un avion de ligne`,
        },
        caption: { en: "In the cockpit", fr: "Dans le cockpit" },
      },
    ],
  },
  {
    id: "football",
    label: { en: "Football", fr: "Football" },
    // À VALIDER : phrase et légende décrivent seulement ce que montre la vidéo.
    intro: {
      en: "On the pitch, ball at my feet.",
      fr: "Sur le terrain, ballon au pied.",
    },
    photos: [],
    videos: [
      {
        src: publicFile("videos/football.mp4"),
        poster: publicFile("videos/football-poster.webp"),
        caption: {
          en: "Ball skills on the pitch",
          fr: "Gestes techniques sur le terrain",
        },
        width: 1080,
        height: 1920,
      },
    ],
  },
  {
    id: "gaming",
    label: { en: "Gaming & setup", fr: "Jeux vidéo & setup" },
    // À VALIDER : phrase et légendes décrivent seulement ce que montrent les photos.
    intro: {
      en: "My setups: where I play, with controllers and RGB keyboards, and where I code and study.",
      fr: "Mes setups : là où je joue, avec manettes et claviers RGB, et là où je code et j'étudie.",
    },
    photos: [
      {
        src: publicFile("photos/gaming-desk.webp"),
        alt: {
          en: "Desk with a curved monitor showing a board game seen from above, a purple-lit keyboard and a mouse",
          fr: "Bureau avec un écran incurvé affichant un jeu de plateau vu de dessus, un clavier éclairé en violet et une souris",
        },
        caption: { en: "Game night at the desk", fr: "Soirée jeu au bureau" },
        portrait: true,
      },
      {
        src: publicFile("photos/gaming-setup.webp"),
        alt: {
          en: "Gaming desk at night: a curved monitor showing a Bayern vs PSG football match screen, a backlit keyboard, two controllers and a laptop",
          fr: "Bureau gaming de nuit : un écran incurvé affichant un match de football Bayern – PSG, un clavier rétroéclairé, deux manettes et un PC portable",
        },
        caption: {
          en: "The gaming corner",
          fr: "Le coin gaming",
        },
        portrait: true,
      },
      {
        src: publicFile("photos/study-desk.webp"),
        alt: {
          en: "Desk with two screens showing C code, a laptop, handwritten notes and a pen",
          fr: "Bureau avec deux écrans affichant du code C, un PC portable, des notes manuscrites et un stylo",
        },
        caption: {
          en: "Study desk: code on the screens, notes on the table",
          fr: "Bureau d'étude : du code à l'écran, des notes sur la table",
        },
        portrait: true,
      },
    ],
  },
  {
    id: "music",
    label: { en: "Music", fr: "Musique" },
    // Piano : chiffres repris des CV (7 ans, dont 5 au Conservatoire). Batterie : « my drums ».
    intro: {
      en: "Piano for 7 years, including 5 at the State Conservatory of Nabeul, and my own drum kit at home.",
      fr: "Sept ans de piano, dont cinq au Conservatoire d'État de Nabeul, et ma propre batterie à la maison.",
    },
    photos: [
      {
        src: publicFile("photos/piano.webp"),
        alt: {
          en: `${profile.firstName} playing an upright piano, wearing a red hoodie and a puffer jacket`,
          fr: `${profile.firstName} joue sur un piano droit, en sweat rouge et doudoune`,
        },
        caption: { en: "At the piano", fr: "Au piano" },
        portrait: true,
      },
      {
        src: publicFile("photos/drums.webp"),
        alt: {
          en: "A blue drum kit with toms, a snare and cymbals, seen from above",
          fr: "Une batterie bleue avec toms, caisse claire et cymbales, vue de dessus",
        },
        caption: { en: "My drums", fr: "Ma batterie" },
        portrait: true,
      },
    ],
  },
  {
    id: "photography",
    label: { en: "Photography", fr: "Photographie" },
    intro: {
      en: "A passion for photography: here are some of the pictures I took.",
      fr: "Une passion pour la photographie : voici quelques-unes de mes photos.",
    },
    photos: [
      {
        src: publicFile("photos/photography/behind-the-camera.webp"),
        alt: {
          en: `${profile.firstName} holding a camera at eye level, ready to shoot`,
          fr: `${profile.firstName} tient un appareil photo à hauteur des yeux, prêt à déclencher`,
        },
        caption: { en: "Behind the camera", fr: "Derrière l'objectif" },
        position: "center top",
      },
      {
        src: publicFile("photos/photography/rose.webp"),
        alt: {
          en: "An orange and yellow rose on a dark, textured background",
          fr: "Une rose orange et jaune sur un fond sombre et texturé",
        },
        caption: { en: "Rose", fr: "Rose" },
      },
      {
        src: publicFile("photos/photography/sunset.webp"),
        alt: {
          en: "Sunset over a mountain, framed by the silhouettes of trees",
          fr: "Coucher de soleil sur une montagne, encadré par des silhouettes d'arbres",
        },
        caption: {
          en: "Sunset through the trees",
          fr: "Coucher de soleil entre les arbres",
        },
      },
      {
        src: publicFile("photos/photography/ruins.webp"),
        alt: {
          en: "Ancient stone ruins with columns and arches, a minaret in the background",
          fr: "Ruines antiques en pierre avec colonnes et arcs, un minaret en arrière-plan",
        },
        caption: { en: "Ancient ruins", fr: "Ruines antiques" },
      },
      {
        src: publicFile("photos/photography/piano-keys.webp"),
        alt: {
          en: "Close-up of worn keys on an old piano",
          fr: "Gros plan sur les touches usées d'un vieux piano",
        },
        caption: { en: "Old piano keys", fr: "Vieilles touches de piano" },
      },
    ],
  },
];

/**
 * Bloc "Today" à la fin de l'onglet Agriculture.
 * Doit rester cohérent avec config.sections.about.content (projet de fin d'études).
 */
export const beyondBridge: Record<"label" | "title" | "text", L> = {
  label: { en: "Today", fr: "Aujourd'hui" },
  title: { en: "From the fields to AI", fr: "Des champs à l'IA" },
  text: {
    en: "My final-year project applies computer vision to fruit trees: 3D reconstruction and automatic computation of canopy volume.",
    fr: "Mon projet de fin d'études applique la vision par ordinateur aux arbres fruitiers : reconstruction 3D et calcul automatique du volume de la canopée.",
  },
};

/* ------------------------------------------------------------------ */
/* Activités (section "Activities") : hackathons, clubs, certifications */
/* Pour en ajouter une : copier un objet du tableau et remplir.        */
/* ------------------------------------------------------------------ */

export type TActivity = {
  id: string;
  title: L;
  date: Text;
  role: L;
  description: L;
  /** Comme les tags des projets : couleur = classe de dégradé de globals.css. */
  tags: { name: string; color: string }[];
  /** 1 ou 2 photos. */
  photos: TPhoto[];
  /** Boutons sous la description (certificat, code source…). */
  links?: TLink[];
};

const activities: TActivity[] = [
  {
    // Source : captures dans public/activities/nuit-info/, sujet officiel 2026
    // et README du projet MEMORIA (Vite + three.js).
    id: "nuit-info-2026",
    title: {
      en: "Nuit de l'Info 2026: MEMORIA",
      fr: "Nuit de l'Info 2026 : MEMORIA",
    },
    date: "2026",
    role: {
      en: "Lead of the night's main challenge: designed the 3D museum, working with a team of 3D developers.",
      fr: "Responsable du défi principal de la nuit : conception du musée 3D, en équipe avec des développeurs 3D.",
    },
    description: {
      en: "The 20th edition's challenge: imagine a museum of humanity's achievements from 2006 to 2046. MEMORIA is an interactive 3D story set in the Museum of Memory in 2046: a hall, four themed eras from 2006 to 2046, interactive artwork panels and a 360° view of the Moon and Mars.",
      fr: "Le défi de la 20e édition : imaginer un musée des réussites de l'Humanité entre 2006 et 2046. MEMORIA est une histoire interactive en 3D dans le Musée de la Mémoire en 2046 : un hall, quatre époques thématiques de 2006 à 2046, des fiches interactives sur les œuvres et une vue à 360° de la Lune et de Mars.",
    },
    tags: [
      { name: "threejs", color: "blue-text-gradient" },
      { name: "vite", color: "green-text-gradient" },
      { name: "3d", color: "pink-text-gradient" },
    ],
    photos: [
      {
        src: publicFile("activities/nuit-info/memoria-title.webp"),
        alt: {
          en: "MEMORIA title screen: a golden title in a classical museum hall, with a Nuit de l'Info 2026 poster",
          fr: "Écran titre de MEMORIA : titre doré dans un hall de musée classique, avec une affiche Nuit de l'Info 2026",
        },
        caption: { en: "Title screen", fr: "Écran titre" },
      },
      {
        src: publicFile("activities/nuit-info/memoria-hall.webp"),
        alt: {
          en: "The museum hall in MEMORIA, with doors leading to the four eras",
          fr: "Le hall du musée dans MEMORIA, avec les portes vers les quatre époques",
        },
        caption: { en: "The museum hall", fr: "Le hall du musée" },
      },
    ],
  },
  {
    id: "ageos-hackathon",
    title: {
      en: "AGEOS Hackathon (5th edition)",
      fr: "Hackathon AGEOS (5e édition)",
    },
    // Dates et lieu : certificat de participation (public/activities/ageos/certificate.webp).
    date: { en: "Oct 4–5, 2025", fr: "4–5 oct. 2025" },
    role: {
      en: "Team lead, 5 members",
      fr: "Responsable d'équipe, 5 membres",
    },
    description: {
      en: "Coordinated a team across app development, AI, 3D modelling and hardware simulation. We built Smart Bin Tracker: AI waste recognition, a 3D model of the bin, and simulated IoT fill-level sensors.",
      fr: "Coordination d'une équipe sur le développement de l'application, l'IA, la modélisation 3D et la simulation matérielle. Nous avons créé Smart Bin Tracker : reconnaissance des déchets par IA, modèle 3D de la poubelle et capteurs IoT de remplissage simulés.",
    },
    tags: [
      { name: "ai", color: "blue-text-gradient" },
      { name: "iot", color: "green-text-gradient" },
      { name: "3d-modelling", color: "pink-text-gradient" },
    ],
    photos: [
      {
        src: publicFile("photos/hackathon.webp"),
        alt: {
          en: `${profile.firstName} posing with teammates in front of the AGEOS Hackathon sponsor wall`,
          fr: `${profile.firstName} et son équipe devant le mur des partenaires du Hackathon AGEOS`,
        },
        caption: { en: "The team", fr: "L'équipe" },
      },
      {
        src: publicFile("photos/pitch.webp"),
        alt: {
          en: `${profile.firstName} holding a microphone and pitching the team's project in front of a slide, with teammates standing nearby`,
          fr: `${profile.firstName}, micro en main, présente le projet de l'équipe devant une diapositive, avec les coéquipiers à côté`,
        },
        caption: {
          en: "Pitching our project in front of the other teams",
          fr: "Présentation de notre projet devant les autres équipes",
        },
      },
    ],
    links: [
      {
        label: ui.viewCertificate,
        url: publicFile("activities/ageos/certificate.webp"),
      },
    ],
  },
  {
    // Texte fourni par Maher (et repris des CV).
    id: "securinets-club",
    title: {
      en: "Securinets Club, ISITCOM",
      fr: "Securinets Club, ISITCOM",
    },
    date: { en: "Since 2025", fr: "Depuis 2025" },
    role: { en: "Member", fr: "Membre" },
    description: {
      en: "Capture The Flag (CTF) competitions, solving applied security challenges in teams.",
      fr: "Compétitions Capture The Flag (CTF) : résolution de défis de sécurité appliquée en équipe.",
    },
    tags: [
      { name: "cybersecurity", color: "blue-text-gradient" },
      { name: "ctf", color: "green-text-gradient" },
      { name: "linux", color: "pink-text-gradient" },
    ],
    photos: [
      {
        src: publicFile("photos/kali-laptop.webp"),
        alt: {
          en: "Laptop at night showing the Kali Linux dragon wallpaper, with a backlit keyboard and a pink-lit mouse",
          fr: "PC portable de nuit avec le fond d'écran dragon de Kali Linux, un clavier rétroéclairé et une souris éclairée en rose",
        },
        caption: {
          en: "My Kali Linux setup for CTF challenges",
          fr: "Mon setup Kali Linux pour les défis CTF",
        },
        portrait: true,
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Certifications (section "Certifications")                           */
/* Fichiers dans public/certificates/ ; le bouton "View certificate"    */
/* n'apparaît que si le fichier existe.                                */
/* ------------------------------------------------------------------ */

export type TCertification = {
  id: string;
  title: Text;
  issuer: string;
  /** Une date placeholder est masquée sur le site publié (la carte reste). */
  date: Text;
  credentialId?: string;
  /** PDF ou image dans public/certificates/. */
  file?: string;
};

const certificate = (name: string) => publicFile(`certificates/${name}`);

const certifications: TCertification[] = [
  {
    id: "nvidia-dli-deep-learning",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    date: { en: "Nov 14, 2026", fr: "14 nov. 2026" },
    credentialId: "EWjST8PsSp6RjIhvqH9rhQ",
    file: certificate("nvidia-dli-fundamentals-of-deep-learning.pdf"),
  },
  {
    id: "ef-set-english",
    title: {
      en: "EF SET English Certificate: B2 (58/100)",
      fr: "Certificat d'anglais EF SET : B2 (58/100)",
    },
    issuer: "EF SET",
    date: { en: "Sep 18, 2025", fr: "18 sept. 2025" },
    file: certificate("ef-set-english-b2.pdf"),
  },
  {
    id: "datacamp-pandas",
    title: "Data Manipulation with pandas",
    issuer: "DataCamp",
    date: { en: "Nov 11, 2025", fr: "11 nov. 2025" },
    file: certificate("datacamp-data-manipulation-with-pandas.webp"),
  },
  {
    id: "datacamp-shell",
    title: "Introduction to Shell",
    issuer: "DataCamp",
    date: { en: "Jun 17, 2025", fr: "17 juin 2025" },
    file: certificate("datacamp-introduction-to-shell.pdf"),
  },
  {
    id: "datacamp-oop-python",
    title: "Object-Oriented Programming in Python",
    issuer: "DataCamp",
    date: { en: "May 18, 2025", fr: "18 mai 2025" },
    file: certificate("datacamp-object-oriented-programming-in-python.pdf"),
  },
  {
    id: "datacamp-python-fundamentals",
    title: "Python Programming Fundamentals",
    issuer: "DataCamp",
    date: { en: "Apr 12, 2025", fr: "12 avr. 2025" },
    file: certificate("datacamp-python-programming-fundamentals.pdf"),
  },
  {
    id: "datacamp-python-toolbox",
    title: "Python Toolbox",
    issuer: "DataCamp",
    date: { en: "Apr 12, 2025", fr: "12 avr. 2025" },
    file: certificate("datacamp-python-toolbox.pdf"),
  },
  {
    id: "datacamp-data-types",
    title: "Data Types in Python",
    issuer: "DataCamp",
    date: { en: "Apr 9, 2025", fr: "9 avr. 2025" },
    file: certificate("datacamp-data-types-in-python.pdf"),
  },
  {
    id: "datacamp-intermediate-python",
    title: "Intermediate Python for Developers",
    issuer: "DataCamp",
    date: { en: "Apr 4, 2025", fr: "4 avr. 2025" },
    file: certificate("datacamp-intermediate-python-for-developers.pdf"),
  },
  {
    id: "epi-vr-workshop",
    title: {
      en: "Virtual reality (VR) hands-on workshop: letter of appreciation",
      fr: "Atelier pratique en réalité virtuelle (VR) : attestation de remerciement",
    },
    issuer: "EPI Educational Group",
    date: { en: "Nov 15, 2026", fr: "15 nov. 2026" },
    file: certificate("epi-vr-workshop-appreciation.webp"),
  },
];

/* ------------------------------------------------------------------ */
/* Créations (section "Creative work", id "creative")                  */
/* Images dans public/creative/<projet>/.                              */
/* ------------------------------------------------------------------ */

export type TCreativeWork = {
  id: string;
  title: L;
  description: L;
  /** Outils établis par les fichiers (ex. interface Blender visible). */
  tools: string[];
  /** Mention affichée sous le titre (ex. projet de fan). */
  note?: L;
  role: Text;
  date: Text;
  /** Précision affichée sous la date (durée, date de fin…). */
  dateNote?: L;
  photos: TPhoto[];
  /** Vidéos (poster obligatoire : rien n'est téléchargé avant la lecture). */
  videos?: TVideo[];
};

const creativePhoto = (
  folder: string,
  name: string,
  caption: L,
  alt: L
): TPhoto => ({
  src: publicFile(`creative/${folder}/${name}.webp`),
  caption,
  alt,
});

const creativeWorks: TCreativeWork[] = [
  {
    // Source : la vidéo (logo Veo visible) et les CV (« GenAI MedFilm », concours, 2026).
    id: "genai-medfilm",
    title: { en: "GenAI MedFilm", fr: "GenAI MedFilm" },
    description: {
      en: "AI-generated video campaign for a patient-safety competition, raising awareness of falsified medicines: the price was low, the cost was higher.",
      fr: "Campagne vidéo générée par IA pour un concours sur la sécurité des patients, qui sensibilise aux médicaments falsifiés : le prix était bas, le coût bien plus élevé.",
    },
    tools: ["Veo"],
    role: {
      en: "Created the film from start to finish, in coordination with two pharmacists.",
      fr: "Réalisation du film de A à Z, en coordination avec deux pharmaciens.",
    },
    date: "2026",
    photos: [],
    videos: [
      {
        src: publicFile("creative/genai-medfilm/genai-medfilm.mp4"),
        poster: publicFile("creative/genai-medfilm/poster.webp"),
        caption: {
          en: "The film (1 min 42 s). Message: buy your medicine only through official supply chains.",
          fr: "Le film (1 min 42 s). Message : achetez vos médicaments uniquement dans les circuits officiels.",
        },
        width: 1280,
        height: 720,
      },
    ],
  },
  {
    id: "choufli-hal-3d",
    title: { en: "Choufli Hal in 3D", fr: "Choufli Hal en 3D" },
    description: {
      en: "Interior sets modelled in Blender: an entrance hall with a staircase, a living room, a dining room, a kitchen, a bedroom, a shop counter and an office.",
      fr: "Décors intérieurs modélisés dans Blender : une entrée avec escalier, un salon, une salle à manger, une cuisine, une chambre, un comptoir de boutique et un bureau.",
    },
    tools: ["Blender"],
    note: {
      en: "3D fan project inspired by the series",
      fr: "Projet 3D de fan, inspiré de la série",
    },
    role: { en: "Created the 3D model.", fr: "Création du modèle 3D." },
    date: { en: "Nov – Dec 2026", fr: "nov. – déc. 2026" },
    dateNote: {
      en: "About one month of work, completed on 3 December 2026.",
      fr: "Environ un mois de travail, terminé le 3 décembre 2026.",
    },
    photos: [
      creativePhoto(
        "choufli-hal",
        "entrance",
        { en: "Entrance hall and staircase", fr: "L'entrée et l'escalier" },
        {
          en: "Blender viewport: an entrance hall with an arch, a door and a stone staircase",
          fr: "Vue Blender : une entrée avec une arche, une porte et un escalier en pierre",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "living-room",
        { en: "Living room", fr: "Le salon" },
        {
          en: "Living room with two green sofas, a rug, a coffee table and an old television",
          fr: "Salon avec deux canapés verts, un tapis, une table basse et une vieille télévision",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "living-room-wide",
        { en: "Living room, wider view", fr: "Le salon, vue large" },
        {
          en: "Wide view of the living room with striped chairs",
          fr: "Vue large du salon avec des chaises rayées",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "dining-room",
        {
          en: "Dining room through the arch",
          fr: "La salle à manger vue par l'arche",
        },
        {
          en: "Dining table and chairs seen through an arched doorway",
          fr: "Table et chaises de salle à manger vues par une porte en arche",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "kitchen",
        { en: "Kitchen", fr: "La cuisine" },
        {
          en: "Kitchen seen from above, with a round table and a character model",
          fr: "Cuisine vue de dessus, avec une table ronde et un personnage",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "bedroom",
        { en: "Bedroom", fr: "La chambre" },
        {
          en: "Bedroom seen from above, with a wooden bed and a dressing table",
          fr: "Chambre vue de dessus, avec un lit en bois et une coiffeuse",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "shop",
        { en: "Shop counter", fr: "Le comptoir de la boutique" },
        {
          en: "A shop counter with shelves of products, computers and a seated character",
          fr: "Un comptoir de boutique avec des étagères de produits, des ordinateurs et un personnage assis",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "office",
        { en: "Office", fr: "Le bureau" },
        {
          en: "An office with a desk, bookcases, an aquarium and a seated character",
          fr: "Un bureau avec une table de travail, des bibliothèques, un aquarium et un personnage assis",
        }
      ),
      creativePhoto(
        "choufli-hal",
        "office-wide",
        { en: "Office, wider view", fr: "Le bureau, vue large" },
        {
          en: "Wide view of the office from above",
          fr: "Vue large du bureau, de dessus",
        }
      ),
    ],
  },
  {
    id: "car-scene",
    title: { en: "Car scene", fr: "Scène automobile" },
    description: {
      en: "A Blender scene: a vintage race car (number 31) in a garage lit by spotlights, with a piano, model race cars on the wall and neon signs.",
      fr: "Une scène Blender : une voiture de course ancienne (numéro 31) dans un garage éclairé par des spots, avec un piano, des modèles de voitures de course au mur et des néons.",
    },
    tools: ["Blender"],
    role: {
      en: "Built the whole scene from scratch.",
      fr: "Construction de toute la scène à partir de zéro.",
    },
    date: { en: "25 November 2026", fr: "25 novembre 2026" },
    photos: [
      creativePhoto(
        "car-scene",
        "car-scene",
        { en: "The scene in Blender", fr: "La scène dans Blender" },
        {
          en: "Blender interface showing a vintage race car numbered 31 in a garage with a piano and neon signs",
          fr: "Interface Blender montrant une voiture de course ancienne numéro 31 dans un garage avec un piano et des néons",
        }
      ),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Brouillons : ce qui est masqué sur le site publié                   */
/* ------------------------------------------------------------------ */

const isInterestReady = (i: TInterest) => {
  const videos = i.videos ?? [];
  return (
    !isPlaceholder(i.intro) &&
    i.photos.length + videos.length > 0 &&
    i.photos.every((p) => publicFileExists(p.src)) &&
    videos.every((v) => publicFileExists(v.src) && publicFileExists(v.poster))
  );
};

// Le rôle peut rester un placeholder : seul ce champ est alors masqué (voir draftField).
const isActivityReady = (a: TActivity) =>
  [a.title, a.date, a.description].every((x) => !isPlaceholder(x)) &&
  a.photos.length > 0 &&
  a.photos.every((p) => publicFileExists(p.src));

/** Catégories "Interests" affichées (toutes en local, seulement les complètes en ligne). */
export const visibleInterests = SHOW_DRAFTS
  ? interests
  : interests.filter(isInterestReady);

/** Activités affichées (toutes en local, seulement les complètes en ligne). */
export const visibleActivities = SHOW_DRAFTS
  ? activities
  : activities.filter(isActivityReady);

const isCertificationReady = (c: TCertification) => !isPlaceholder(c.title);

const isCreativeReady = (w: TCreativeWork) => {
  const videos = w.videos ?? [];
  return (
    [w.title, w.description].every((x) => !isPlaceholder(x)) &&
    w.photos.length + videos.length > 0 &&
    w.photos.every((p) => publicFileExists(p.src)) &&
    videos.every((v) => publicFileExists(v.src) && publicFileExists(v.poster))
  );
};

/** Certifications affichées (le bouton du fichier est géré par la carte). */
export const visibleCertifications = SHOW_DRAFTS
  ? certifications
  : certifications.filter(isCertificationReady);

/** Créations affichées (toutes en local, seulement les complètes en ligne). */
export const visibleCreativeWorks = SHOW_DRAFTS
  ? creativeWorks
  : creativeWorks.filter(isCreativeReady);

/** Documents affichés (tous en local, seulement ceux présents dans public/docs en ligne). */
export const visibleDocuments = SHOW_DRAFTS
  ? documents
  : documents.filter((d) => publicFileExists(d.url));
