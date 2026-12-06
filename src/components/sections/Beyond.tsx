import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import {
  visibleProofs,
  todo,
  TProof,
  SHOW_DRAFTS,
} from "../../constants/profile";
import { Header } from "../atoms/Header";
import { SmartText } from "../atoms/SmartText";

/** Photo en lazy loading ; si le fichier n'existe pas encore, affiche un placeholder visible. */
const ProofPhoto: React.FC<{ proof: TProof }> = ({ proof }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="bg-black-100 flex h-full w-full items-center justify-center p-4 text-center">
        <SmartText
          text={todo(
            `photo ${proof.photo.replace(/^.*?photos\//, "public/photos/")}`
          )}
          className="text-[13px]"
        />
      </div>
    );
  }

  return (
    <img
      src={proof.photo}
      alt={proof.photoAlt}
      loading="lazy"
      decoding="async"
      width={600}
      height={400}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};

/** Note interne : visible uniquement en local (npm run dev), jamais sur le site publié. */
const ValidateBadge = () =>
  SHOW_DRAFTS ? (
    <span className="rounded-full bg-amber-400/90 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-black">
      À valider
    </span>
  ) : null;

const ProofCard: React.FC<{ proof: TProof; index: number }> = ({
  proof,
  index,
}) => {
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  const step = String(index + 1).padStart(2, "0");

  return (
    <motion.li variants={fadeIn("up", "spring", index * 0.15, 0.75)}>
      {/* Étape du parcours */}
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#915EFF] text-[13px] font-bold text-white">
          {step}
        </span>
        <span className="text-secondary text-[14px] uppercase tracking-wider">
          {proof.stage}
        </span>
        <span className="green-pink-gradient h-[2px] flex-1 rounded-full opacity-60" />
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${proof.stage} — ${
          flipped ? "show photo" : "show the proof"
        }`}
        className="perspective block h-[440px] w-full rounded-[20px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
      >
        <motion.div
          className="preserve-3d relative h-full w-full"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 120, damping: 16 }
          }
        >
          {/* Recto : photo + compétence */}
          <div
            className="backface-hidden green-pink-gradient shadow-card absolute inset-0 rounded-[20px] p-[1px]"
            aria-hidden={flipped}
          >
            <div className="bg-tertiary flex h-full flex-col overflow-hidden rounded-[20px]">
              <div className="relative h-[260px] w-full overflow-hidden">
                <ProofPhoto proof={proof} />
                {proof.toValidate && (
                  <div className="absolute left-3 top-3">
                    <ValidateBadge />
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-secondary text-[12px] uppercase tracking-wider">
                  Skill
                </p>
                <SmartText
                  as="h3"
                  text={proof.skill}
                  className="mt-1 text-[20px] font-bold text-white"
                />
                <p className="mt-auto text-[13px] text-[#dfd9ff]">
                  Tap to see the proof ↻
                </p>
              </div>
            </div>
          </div>

          {/* Verso : fait précis */}
          <div
            className="backface-hidden rotate-y-180 green-pink-gradient shadow-card absolute inset-0 rounded-[20px] p-[1px]"
            aria-hidden={!flipped}
          >
            <div className="bg-tertiary flex h-full flex-col rounded-[20px] p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-secondary text-[12px] uppercase tracking-wider">
                  The proof
                </p>
                {proof.toValidate && <ValidateBadge />}
              </div>
              <SmartText
                as="h3"
                text={proof.skill}
                className="mt-3 text-[20px] font-bold text-white"
              />
              <SmartText
                as="p"
                text={proof.fact}
                className="text-white-100 mt-4 text-[16px] leading-[26px]"
              />
              <p className="mt-auto text-[13px] text-[#dfd9ff]">
                Tap to go back ↺
              </p>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
};

const Beyond = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.beyond} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {config.sections.beyond.content}
      </motion.p>

      <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProofs.map((proof, index) => (
          <ProofCard key={proof.id} proof={proof} index={index} />
        ))}
      </ol>
    </>
  );
};

export default SectionWrapper(Beyond, "beyond");
