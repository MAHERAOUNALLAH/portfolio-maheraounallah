import { profile, dotcomInternship } from "./profile";

type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
    intro: string;
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    tech: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
    beyond: Required<TSection>;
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
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "Internship, project, collaboration...",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I'm a third-year Computer Science student at ISITCOM (University of
      Sousse), awarded the distinction "Very Good" in both completed years.
      I work on applied artificial intelligence and computer vision, and I'm
      developing a final-year project on the 3D reconstruction of fruit trees
      and the automatic computation of canopy volume. Through two internships
      (Devoteam Tunisia, ${dotcomInternship.company}) and several projects, I've built RAG-powered
      assistants with Python, LLMs and PostgreSQL, as well as React, Next.js and
      Three.js web experiences. I speak Arabic, French and English.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Experience & Education.",
    },
    tech: {
      p: "What I work with",
      h2: "Tech stack.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    beyond: {
      p: "Beyond the code",
      h2: "Since childhood.",
      content: `What I practise away from the keyboard shaped how I work.
      Each card is a real moment of my journey: tap it to see the proof behind
      the skill.`,
    },
    documents: {
      p: "Download",
      h2: "Documents.",
      content: `My résumés and application documents, ready to preview or
      download. Every document tells the same story as this site.`,
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `A selection of projects from my GitHub, covering AI, computer
    vision, 3D and full-stack web development. Click the GitHub icon on a card
    to open its source code, or browse everything at github.com/MAHERAOUNALLAH.`,
    },
  },
};
