import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { visibleDocuments, TDocument } from "../../constants/profile";
import { useFileAvailable } from "../../utils/useFileAvailable";
import { Header } from "../atoms/Header";
import { InternshipCard } from "../atoms/InternshipCard";
import { ui, useLang } from "../../i18n/lang";

const buttonBase =
  "inline-flex items-center justify-center rounded-xl px-4 py-2 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]";

const DocIcon: React.FC<{ kind: TDocument["kind"] }> = ({ kind }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-8 w-8 text-[#915EFF]"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    aria-hidden="true"
  >
    {kind === "video" ? (
      <>
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="M16 10l5-3v10l-5-3z" />
      </>
    ) : (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>
    )}
  </svg>
);

const DocumentCard: React.FC<{ doc: TDocument; index: number }> = ({
  doc,
  index,
}) => {
  const status = useFileAvailable(doc.url);
  const { t } = useLang();
  const available = status === "available";

  return (
    <motion.article
      // the video card is the target of the "Watch my video CV" button (About)
      id={doc.kind === "video" ? doc.id : undefined}
      variants={fadeIn("up", "spring", index * 0.15, 0.75)}
      className="bg-tertiary shadow-card flex scroll-mt-28 flex-col rounded-[20px] p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <DocIcon kind={doc.kind} />
        <div className="flex gap-2">
          {doc.lang && (
            <span className="bg-black-100 rounded-full px-3 py-1 text-[12px] font-semibold text-white">
              {doc.lang}
            </span>
          )}
          {status === "missing" && (
            <span className="rounded-full border border-dashed border-[#915EFF] px-3 py-1 text-[12px] font-semibold text-[#dfd9ff]">
              {t(ui.comingSoon)}
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-4 text-[20px] font-bold text-white">{t(doc.title)}</h3>
      <p className="text-secondary mt-1 text-[14px]">{t(doc.description)}</p>

      {available && doc.kind === "video" && (
        <video
          className="mt-4 aspect-video w-full rounded-xl bg-black object-cover"
          src={doc.url}
          poster={doc.poster}
          width={1280}
          height={720}
          aria-label={t(doc.title)}
          controls
          playsInline
          preload="none"
        />
      )}

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {available ? (
          <>
            {doc.kind === "pdf" && (
              <a
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className={`${buttonBase} bg-black-100 text-white hover:bg-[#1d1836]`}
              >
                {t(ui.preview)}
              </a>
            )}
            <a
              href={doc.url}
              download={doc.downloadName}
              className={`${buttonBase} bg-[#915EFF] text-white hover:bg-[#804dee]`}
            >
              {t(ui.download)}
            </a>
          </>
        ) : (
          <span
            className={`${buttonBase} bg-black-100 text-secondary cursor-not-allowed`}
            aria-disabled="true"
          >
            {t(status === "checking" ? ui.checking : ui.availableSoon)}
          </span>
        )}
      </div>
    </motion.article>
  );
};

const Documents = () => {
  const { t } = useLang();
  return (
    <>
      <Header useMotion={true} {...config.sections.documents} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {t(config.sections.documents.content)}
      </motion.p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleDocuments.map((doc, index) => (
          <DocumentCard key={doc.id} doc={doc} index={index} />
        ))}
      </div>

      <motion.div
        variants={fadeIn("up", "spring", 0.3, 0.75)}
        className="mt-12"
      >
        <InternshipCard heading={ui.featuredInternship} />
      </motion.div>
    </>
  );
};

export default SectionWrapper(Documents, "documents");
