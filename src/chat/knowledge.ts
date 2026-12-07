/**
 * What the chatbot knows, built from the site's own data (profile.ts, index.ts, config.ts),
 * so it stays in step with the site.
 *
 * Run by scripts/build-chat-knowledge.mjs (on `npm run dev` and `npm run build`), which writes
 * the result to api/_knowledge.ts for the serverless function. Never imported by the page.
 *
 * Only what the published site shows: it uses the same `visible*` lists as the sections
 * (drafts and placeholders are left out), and leaves out the e-mail address. The site holds
 * no phone number, home address or date of birth.
 */

import { config } from "../constants/config";
import {
  experiences,
  navLinks,
  projects,
  services,
  technologies,
} from "../constants";
import {
  beyondBridge,
  isPlaceholder,
  profile,
  visibleActivities,
  visibleCertifications,
  visibleCreativeWorks,
  visibleDocuments,
  visibleInterests,
} from "../constants/profile";
import { tr, type Text } from "../i18n/lang";

/** English text of a field, or "" while it is still a placeholder. */
const en = (value: Text | undefined | null) =>
  value === undefined || value === null || isPlaceholder(value)
    ? ""
    : tr(value, "en").replace(/\s+/g, " ").trim();

const line = (label: string, value: string) =>
  value ? `${label}: ${value}` : "";

const block = (...lines: string[]) => lines.filter(Boolean).join("\n");

export const buildKnowledge = (): string => {
  const sections = [
    "# Identity",
    block(
      line("Name", profile.fullName),
      line("Headline", profile.tagline.map(en).join(" ")),
      line("Short intro", en(profile.shortIntro)),
      line("GitHub", profile.githubUrl),
      "Contact: through the contact form at the bottom of the site (section #contact)."
    ),

    "# About",
    en(config.sections.about.content),
    line("What he does", services.map((s) => en(s.title)).join(", ")),
    line(`${en(beyondBridge.title)}`, en(beyondBridge.text)),

    "# Experience and education (timeline, most recent first)",
    experiences
      .map((xp) =>
        block(
          `## ${en(xp.title)} — ${en(xp.companyName)} (${en(xp.date)})`,
          ...xp.points.map((p) => `- ${en(p)}`)
        )
      )
      .join("\n\n"),

    "# Tech stack",
    technologies.map((t) => en(t.name)).join(", "),

    "# Projects",
    projects
      .map((p) =>
        block(
          `## ${en(p.name)}`,
          en(p.description),
          line("Tags", p.tags.map((t) => t.name).join(", ")),
          line("Source code", p.sourceCodeLink ?? "")
        )
      )
      .join("\n\n"),

    "# Activities",
    visibleActivities
      .map((a) =>
        block(
          `## ${en(a.title)} (${en(a.date)})`,
          line("Role", en(a.role)),
          en(a.description),
          line("Tags", a.tags.map((t) => t.name).join(", "))
        )
      )
      .join("\n\n"),

    "# Certifications",
    visibleCertifications
      .map((c) =>
        [`- ${en(c.title)}`, c.issuer && `issued by ${c.issuer}`, en(c.date)]
          .filter(Boolean)
          .join(", ")
      )
      .join("\n"),

    "# Creative work",
    visibleCreativeWorks
      .map((w) =>
        block(
          `## ${en(w.title)}${en(w.date) ? ` (${en(w.date)})` : ""}`,
          en(w.note),
          en(w.dateNote),
          line("Role", en(w.role)),
          en(w.description),
          line("Tools", w.tools.join(", "))
        )
      )
      .join("\n\n"),

    "# Interests (outside of code)",
    visibleInterests
      .map((i) =>
        block(
          `## ${en(i.label)}`,
          en(i.intro),
          line(
            "Photos on the site",
            i.photos.map((p) => en(p.caption)).join("; ")
          )
        )
      )
      .join("\n\n"),

    "# Documents available on the site (section #documents)",
    visibleDocuments
      .map(
        (d) =>
          `- ${en(d.title)}${d.lang ? ` (${d.lang})` : ""}: ${en(
            d.description
          )}`
      )
      .join("\n"),

    "# Sections of the site (link with #id)",
    navLinks.map((n) => `- ${en(n.title)}: #${n.id}`).join("\n"),
  ];

  return sections.filter(Boolean).join("\n\n");
};

/** The ids the chatbot may link to (also used by the page to accept a link). */
export const sectionIds = (): string[] => navLinks.map((n) => n.id);
