import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { config } from "../../constants/config";
import {
  draftField,
  publicFileExists,
  SHOW_DRAFTS,
  TCertification,
  visibleCertifications,
} from "../../constants/profile";
import { revealOnScroll, useReveal } from "../../utils/useReveal";
import { ui, useLang } from "../../i18n/lang";
import { Header } from "../atoms/Header";
import { SmartText } from "../atoms/SmartText";
import { linkButton } from "../atoms/CardLinks";

const BadgeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 shrink-0 text-[#915EFF]"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    aria-hidden="true"
  >
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 13.9 7 22l5-3 5 3-1.5-8.1" />
  </svg>
);

const CertificationCard: React.FC<{ cert: TCertification; index: number }> = ({
  cert,
  index,
}) => {
  const { t } = useLang();
  const reveal = useReveal();
  const date = draftField(cert.date);
  const hasFile =
    cert.file !== undefined && (SHOW_DRAFTS || publicFileExists(cert.file));

  return (
    <motion.li
      {...revealOnScroll}
      variants={reveal("up", Math.min(index, 5) * 0.08)}
      className="green-pink-gradient shadow-card rounded-[20px] p-[1px]"
    >
      <article className="bg-tertiary flex h-full flex-col rounded-[19px] p-6">
        <div className="flex items-start gap-3">
          <BadgeIcon />
          <div className="min-w-0">
            <SmartText
              as="h3"
              text={cert.title}
              className="text-[18px] font-bold leading-snug text-white"
            />
            <p className="mt-1 text-[14px] font-semibold text-[#dfd9ff]">
              {cert.issuer}
            </p>
          </div>
        </div>

        {date && (
          <SmartText
            as="p"
            text={date}
            className="text-secondary mt-4 text-[13px] uppercase tracking-wider"
          />
        )}
        {cert.credentialId && (
          <p className="text-secondary mt-1 break-all text-[13px]">
            {t(ui.credentialId)}: {cert.credentialId}
          </p>
        )}

        {hasFile && (
          <div className="mt-auto pt-6">
            <a
              href={cert.file}
              target="_blank"
              rel="noreferrer"
              className={`${linkButton} bg-[#915EFF] text-white hover:bg-[#804dee]`}
            >
              {t(ui.viewCertificate)}
              <span className="sr-only"> {t(ui.opensInNewTab)}</span>
            </a>
          </div>
        )}
      </article>
    </motion.li>
  );
};

const Certifications = () => (
  <>
    <Header useMotion={true} {...config.sections.certifications} />

    <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {visibleCertifications.map((cert, index) => (
        <CertificationCard key={cert.id} cert={cert} index={index} />
      ))}
    </ul>
  </>
);

export default SectionWrapper(Certifications, "certifications");
