import type { L, Text } from "../i18n/lang";

export type TExperience = {
  title: Text;
  companyName: Text;
  icon: string;
  iconBg: string;
  date: L;
  points: Text[];
};

export type TTestimonial = {
  name: string;
  testimonial: string;
  designation: string;
  company: string;
  image: string;
};

export type TProject = {
  name: Text;
  description: L;
  tags: {
    name: string;
    color: string;
  }[];
  /** Fallback image (GitHub preview) when there is no screenshot. */
  image: string;
  /** No link = no GitHub button on the card. */
  sourceCodeLink?: string;
  /** Real screenshots in public/projects/<name>/: the first one is the card image. */
  screenshots?: TScreenshot[];
};

/** Same shape as TPhoto (profile.ts), so it opens in the Lightbox. */
export type TScreenshot = {
  src: string;
  alt: L;
  caption: L;
  /** CSS object-position in the card image (default: center). */
  position?: string;
};

export type TTechnology = {
  name: Text;
  icon: string;
};

export type TNavLink = {
  id: string;
  title: L;
};

export type TService = {
  title: L;
  icon: string;
};

export type TMotion = {
  direction: "up" | "down" | "left" | "right" | "";
  type: "tween" | "spring" | "just" | "";
  delay: number;
  duration: number;
};
