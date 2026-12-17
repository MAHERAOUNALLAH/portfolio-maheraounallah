import { profile, dotcomInternship } from "./profile";
import type { L } from "../i18n/lang";

type TSection = {
  p: L;
  h2: L;
  content?: L;
};

type TField = { span: L; placeholder: L };

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: L[];
    intro: L;
  };
  contact: {
    form: {
      name: TField;
      email: TField;
      message: TField;
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    tech: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
    beyond: Required<TSection>;
    activities: TSection;
    certifications: TSection;
    creative: TSection;
    documents: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: profile.fullName,
    fullName: profile.fullName,
    email: profile.email,
  },
  hero: {
    name: profile.firstName,
    p: profile.tagline,
    intro: profile.shortIntro,
  },
  contact: {
    p: { en: "Get in touch", fr: "Me contacter" },
    h2: { en: "Contact.", fr: "Contact." },
    form: {
      name: {
        span: { en: "Your Name", fr: "Votre nom" },
        placeholder: {
          en: "What's your name?",
          fr: "Comment vous appelez-vous ?",
        },
      },
      email: {
        span: { en: "Your Email", fr: "Votre e-mail" },
        placeholder: {
          en: "What's your email?",
          fr: "Quelle est votre adresse e-mail ?",
        },
      },
      message: {
        span: { en: "Your Message", fr: "Votre message" },
        placeholder: {
          en: "Internship, project, collaboration...",
          fr: "Stage, projet, collaboration...",
        },
      },
    },
  },
  sections: {
    about: {
      p: { en: "Introduction", fr: "Introduction" },
      h2: { en: "Overview.", fr: "Présentation." },
      content: {
        en: `I'm a third-year Computer Science student at ISITCOM (University of
      Sousse), awarded the distinction "Very Good" in both completed years.
      I work on applied artificial intelligence and computer vision, and I'm
      developing a final-year project on the 3D reconstruction of fruit trees
      and the automatic computation of canopy volume. Through two internships
      (Devoteam Tunisia, ${dotcomInternship.company}) and several projects, I've built RAG-powered
      assistants with Python, LLMs and PostgreSQL, as well as React, Next.js and
      Three.js web experiences.      As a software developer in Tunisia and a React developer, I am building my AI engineering profile through hands-on projects. I speak Arabic, French and English.`,
        fr: `Je suis en troisième année de licence d'informatique à l'ISITCOM
      (Université de Sousse), avec la mention « Très Bien » lors des deux années
      validées. Je travaille sur l'intelligence artificielle appliquée et la
      vision par ordinateur, et je développe un projet de fin d'études sur la
      reconstruction 3D d'arbres fruitiers et le calcul automatique du volume de
      la canopée. À travers deux stages (Devoteam Tunisia, ${dotcomInternship.company}) et plusieurs
      projets, j'ai conçu des assistants basés sur le RAG avec Python, des LLM et
      PostgreSQL, ainsi que des expériences web en React, Next.js et Three.js.
      Développeur logiciel en Tunisie et développeur React, je construis mon parcours d'ingénieur IA avec des projets concrets.
      Je parle arabe, français et anglais.`,
      },
    },
    experience: {
      p: { en: "What I have done so far", fr: "Mon parcours" },
      h2: { en: "Experience & Education.", fr: "Expérience & formation." },
    },
    tech: {
      p: { en: "What I work with", fr: "Mes outils" },
      h2: { en: "Tech stack.", fr: "Technologies." },
    },
    feedbacks: {
      p: { en: "What others say", fr: "Ce qu'on dit de moi" },
      h2: { en: "Testimonials.", fr: "Témoignages." },
    },
    beyond: {
      p: { en: "Beyond the code", fr: "Au-delà du code" },
      h2: { en: "Interests.", fr: "Centres d'intérêt." },
      content: {
        en: "What I do away from the keyboard shaped how I work.",
        fr: "Ce que je fais loin du clavier a façonné ma façon de travailler.",
      },
    },
    activities: {
      p: { en: "Hands-on experience", fr: "Expérience de terrain" },
      h2: { en: "Activities.", fr: "Activités." },
    },
    certifications: {
      p: { en: "Credentials", fr: "Attestations" },
      h2: { en: "Certifications.", fr: "Certifications." },
    },
    creative: {
      p: { en: "Creative side", fr: "Côté créatif" },
      h2: { en: "Creative work.", fr: "Créations." },
    },
    documents: {
      p: { en: "Download", fr: "Télécharger" },
      h2: { en: "Documents.", fr: "Documents." },
      content: {
        en: `My résumés and application documents, ready to preview or
      download. Every document tells the same story as this site.`,
        fr: `Mes CV et documents de candidature, à consulter ou à télécharger.
      Chaque document raconte la même histoire que ce site.`,
      },
    },
    works: {
      p: { en: "My work", fr: "Mes réalisations" },
      h2: { en: "Projects.", fr: "Projets." },
      content: {
        en: `A selection of projects from my GitHub, covering AI, computer
    vision, 3D and full-stack web development. Click the GitHub icon on a card
    to open its source code, or browse everything at github.com/MAHERAOUNALLAH.`,
        fr: `Une sélection de projets de mon GitHub : IA, vision par ordinateur,
    3D et développement web full-stack. Cliquez sur l'icône GitHub d'une carte
    pour ouvrir son code source, ou parcourez tout sur github.com/MAHERAOUNALLAH.`,
      },
    },
  },
};
