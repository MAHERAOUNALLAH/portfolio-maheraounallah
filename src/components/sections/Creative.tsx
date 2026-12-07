import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { config } from "../../constants/config";
import {
  draftField,
  TCreativeWork,
  TPhoto,
  visibleCreativeWorks,
} from "../../constants/profile";
import { revealOnScroll, useReveal } from "../../utils/useReveal";
import { ui, useLang } from "../../i18n/lang";
import { Header } from "../atoms/Header";
import { SmartText } from "../atoms/SmartText";
import PhotoTile from "../atoms/PhotoTile";
import Lightbox from "../atoms/Lightbox";
import VideoTile from "../atoms/VideoTile";

/** One card per work: text on top, then its image gallery (click = lightbox). */
const CreativeCard: React.FC<{
  work: TCreativeWork;
  onOpen: (photo: TPhoto) => void;
}> = ({ work, onOpen }) => {
  const { t } = useLang();
  const reveal = useReveal();
  const role = draftField(work.role);
  const date = draftField(work.date);
  const many = work.photos.length > 2;
  const videos = work.videos ?? [];

  return (
    <motion.li
      {...revealOnScroll}
      variants={reveal("up")}
      className="green-pink-gradient shadow-card rounded-[24px] p-[1px]"
    >
      <article className="bg-tertiary rounded-[23px] p-5 sm:p-8">
        <div className="max-w-3xl">
          {date && (
            <SmartText
              as="p"
              text={date}
              className="text-secondary text-[13px] uppercase tracking-wider"
            />
          )}
          {work.dateNote && (
            <p className="text-secondary mt-1 text-[13px]">
              {t(work.dateNote)}
            </p>
          )}
          <h3 className="mt-2 text-[24px] font-bold leading-tight text-white sm:text-[28px]">
            {t(work.title)}
          </h3>
          {work.note && (
            <p className="mt-2 text-[14px] italic text-[#dfd9ff]">
              {t(work.note)}
            </p>
          )}
          {role && (
            <SmartText
              as="p"
              text={role}
              className="mt-2 text-[15px] font-semibold text-[#dfd9ff]"
            />
          )}
          <p className="text-white-100 mt-4 text-[15px] leading-[26px] sm:text-[16px] sm:leading-[28px]">
            {t(work.description)}
          </p>
          {work.tools.length > 0 && (
            <p className="mt-4 text-[14px]">
              <span className="text-secondary">{t(ui.builtWith)}: </span>
              {work.tools.map((tool) => (
                <span key={tool} className="blue-text-gradient mr-3">
                  #{tool.toLowerCase()}
                </span>
              ))}
            </p>
          )}
        </div>

        {videos.length > 0 && (
          <div className="mt-8 max-w-4xl">
            {videos.map((video) => (
              <VideoTile key={video.src} video={video} />
            ))}
          </div>
        )}

        {work.photos.length > 0 && (
          <div
            className={`mt-8 grid gap-x-5 gap-y-6 ${
              many ? "grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {work.photos.map((photo) => (
              <PhotoTile key={photo.src} photo={photo} onOpen={onOpen} />
            ))}
          </div>
        )}
      </article>
    </motion.li>
  );
};

const Creative = () => {
  const [lightbox, setLightbox] = useState<TPhoto | null>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <>
      <Header useMotion={true} {...config.sections.creative} />

      <ul className="mt-12 flex flex-col gap-10">
        {visibleCreativeWorks.map((work) => (
          <CreativeCard key={work.id} work={work} onOpen={setLightbox} />
        ))}
      </ul>

      <Lightbox photo={lightbox} onClose={closeLightbox} />
    </>
  );
};

export default SectionWrapper(Creative, "creative");
