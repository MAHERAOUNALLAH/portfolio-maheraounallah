import React, { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { config } from "../../constants/config";
import {
  visibleInterests,
  beyondBridge,
  todo,
  TInterest,
  TPhoto,
  SHOW_DRAFTS,
} from "../../constants/profile";
import { useReveal } from "../../utils/useReveal";
import { ui, useLang } from "../../i18n/lang";
import { Header } from "../atoms/Header";
import { SmartText } from "../atoms/SmartText";
import PhotoTile from "../atoms/PhotoTile";
import Lightbox from "../atoms/Lightbox";
import VideoTile from "../atoms/VideoTile";

/** "From the fields to AI": closes the Agriculture tab. */
const Bridge = () => {
  const { t } = useLang();

  return (
    <div className="green-pink-gradient shadow-card mt-12 rounded-[24px] p-[1px]">
      <div className="bg-tertiary rounded-[23px] px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#00cea8]">
          {t(beyondBridge.label)}
        </p>
        <h3 className="mt-2 text-[26px] font-black text-white sm:text-[36px]">
          {t(beyondBridge.title)}
        </h3>
        <p className="text-white-100 mt-4 max-w-3xl text-[16px] leading-[28px] sm:text-[18px] sm:leading-[30px]">
          {t(beyondBridge.text)}
        </p>
      </div>
    </div>
  );
};

const InterestPanel: React.FC<{
  interest: TInterest;
  onOpen: (photo: TPhoto) => void;
}> = ({ interest, onOpen }) => {
  const videos = interest.videos ?? [];
  const empty = interest.photos.length + videos.length === 0;

  return (
    <>
      <SmartText
        as="p"
        text={interest.intro}
        className="text-white-100 max-w-3xl text-[16px] leading-[28px] sm:text-[18px] sm:leading-[30px]"
      />

      {empty && SHOW_DRAFTS ? (
        <p className="mt-8">
          <SmartText
            text={todo(
              `photos for "${interest.id}" in public/photos/ + profile.ts`
            )}
          />
        </p>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {interest.photos.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} onOpen={onOpen} />
          ))}
          {videos.map((video) => (
            <VideoTile key={video.src} video={video} />
          ))}
        </div>
      )}

      {interest.id === "agriculture" && <Bridge />}
    </>
  );
};

const Beyond = () => {
  const { t } = useLang();
  const reveal = useReveal();
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(visibleInterests[0]?.id);
  const [lightbox, setLightbox] = useState<TPhoto | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const selectedIndex = Math.max(
    0,
    visibleInterests.findIndex((i) => i.id === selectedId)
  );
  const selected = visibleInterests[selectedIndex];

  // Tabs pattern: arrows move between tabs (and select them), Home / End jump to the ends.
  const onTabKeyDown = (e: React.KeyboardEvent) => {
    const last = visibleInterests.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: selectedIndex === last ? 0 : selectedIndex + 1,
      ArrowLeft: selectedIndex === 0 ? last : selectedIndex - 1,
      Home: 0,
      End: last,
    };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelectedId(visibleInterests[next].id);
    tabRefs.current[next]?.focus();
  };

  if (!selected) return null;

  return (
    <>
      <Header useMotion={true} {...config.sections.beyond} />

      <motion.p
        variants={reveal("", 0.1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {t(config.sections.beyond.content)}
      </motion.p>

      <motion.div
        variants={reveal("up", 0.15)}
        role="tablist"
        aria-label={t(ui.interestCategories)}
        onKeyDown={onTabKeyDown}
        className="mt-10 flex flex-wrap gap-3"
      >
        {visibleInterests.map((interest, index) => {
          const active = index === selectedIndex;
          return (
            <button
              key={interest.id}
              ref={(el) => (tabRefs.current[index] = el)}
              type="button"
              role="tab"
              id={`interest-tab-${interest.id}`}
              aria-selected={active}
              aria-controls={`interest-panel-${interest.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setSelectedId(interest.id)}
              className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] ${
                active
                  ? "bg-[#7D45E8] text-white shadow-[0_8px_30px_-8px_rgba(145,94,255,0.8)]"
                  : "bg-tertiary text-secondary hover:text-white"
              }`}
            >
              {t(interest.label)}
            </button>
          );
        })}
      </motion.div>

      {/* key = category: the new panel mounts at once and fades in */}
      <motion.div
        key={selected.id}
        role="tabpanel"
        id={`interest-panel-${selected.id}`}
        aria-labelledby={`interest-tab-${selected.id}`}
        tabIndex={0}
        // Keep this text visible in the static HTML before the client hydrates.
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.25 }}
        className="mt-10 rounded-[20px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050816]"
      >
        <InterestPanel interest={selected} onOpen={setLightbox} />
      </motion.div>

      <Lightbox photo={lightbox} onClose={closeLightbox} />
    </>
  );
};

export default SectionWrapper(Beyond, "beyond");
