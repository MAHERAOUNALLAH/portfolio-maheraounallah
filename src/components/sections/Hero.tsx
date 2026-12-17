import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { config } from "../../constants/config";
import AvatarTurntable from "../atoms/AvatarTurntable";
import { useInView } from "../../utils/useInView";
import { ui, useLang } from "../../i18n/lang";

const DESKTOP_QUERY = "(min-width: 768px)";
const ComputersCanvas = lazy(() => import("../canvas/Computers"));

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
};

/** true once the page has finished loading and the browser is idle. */
const usePageIdle = () => {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let cancel = () => {};
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(() => setIdle(true), {
          timeout: 1500,
        });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(() => setIdle(true), 200);
        cancel = () => window.clearTimeout(id);
      }
    };
    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }
    return () => {
      window.removeEventListener("load", schedule);
      cancel();
    };
  }, []);
  return idle;
};

/**
 * The 3D desktop PC in its own block (never behind the text or the avatar).
 * Desktop: drag to spin it horizontally. Mobile: no touch controls, so the page scrolls.
 * It turns slowly on its own in both cases.
 */
const PcStage: React.FC<{
  show: boolean;
  draggable: boolean;
  className: string;
}> = ({ show, draggable, className }) => {
  const [dragged, setDragged] = useState(false);
  const { t } = useLang();

  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        onPointerDown={draggable ? () => setDragged(true) : undefined}
        className={`h-full w-full ${
          draggable
            ? "pointer-events-auto cursor-grab active:cursor-grabbing"
            : "pointer-events-none"
        }`}
      >
        {show && (
          <Suspense fallback={null}>
            <ComputersCanvas draggable={draggable} />
          </Suspense>
        )}
      </div>

      {/* hint, like the avatar's: hidden after the first drag */}
      {draggable && (
        <p
          aria-hidden="true"
          className={`text-secondary pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[13px] transition-opacity duration-700 ${
            show && !dragged ? "opacity-80" : "opacity-0"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
          </svg>
          {t(ui.dragToRotate)}
        </p>
      )}
    </div>
  );
};

/**
 * Mobile (< md): text, the 3D avatar, the 3D PC (≈300 px block), then the scroll hint.
 * Desktop (≥ md): text with the 3D PC under it on the left, 3D avatar on the right.
 *
 * The PC model weighs ~10 MB: its canvas is only mounted once the Hero is on screen and
 * the page has finished loading, so the text and the avatar show up first.
 * Only one PC canvas exists at a time (desktop OR mobile slot).
 */
const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const inView = useInView(sectionRef);
  const pageIdle = usePageIdle();
  const { t } = useLang();
  const showPc = inView && pageIdle;

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative mx-auto w-full md:h-screen md:min-h-[640px]"
    >
      <div
        className={`relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center gap-10 pt-[120px] ${styles.paddingX} md:flex-row md:justify-between md:gap-8 md:pb-16 md:pt-[80px]`}
      >
        <div className="flex w-full min-w-0 flex-1 flex-row items-start gap-5">
          <div className="mt-5 flex flex-col items-center justify-center">
            <div className="h-5 w-5 rounded-full bg-[#915EFF]" />
            <div className="violet-gradient h-40 w-1 sm:h-80" />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className={`${styles.heroHeadText} text-white`}>
              {t(ui.greeting)}{" "}
              <span className="text-[#915EFF]">{config.hero.name}</span>
            </h1>
            <p className={`${styles.heroSubText} text-white-100 mt-2`}>
              {t(config.hero.p[0])} <br className="hidden sm:block" />
              {t(config.hero.p[1])}
            </p>
            <p className="text-secondary mt-4 max-w-xl text-[14px] sm:text-[17px] sm:leading-[28px]">
              {t(config.hero.intro)}
            </p>

            {/* PC under the text, beside the violet line */}
            {isDesktop && (
              <PcStage
                show={showPc}
                draggable
                className="mt-6 h-[clamp(220px,calc(100vh-560px),340px)] w-full"
              />
            )}
          </div>
        </div>

        <AvatarTurntable className="hero-avatar shrink-0" />

        {!isDesktop && (
          <PcStage
            show={showPc}
            draggable={false}
            className="h-[300px] w-full"
          />
        )}
      </div>

      <div className="relative z-10 flex w-full items-center justify-center pb-10 pt-14 md:absolute md:bottom-8 md:pb-0 md:pt-0">
        <a href="#about" aria-label={t(ui.scrollToAbout)}>
          <div className="border-secondary flex h-[64px] w-[35px] items-start justify-center rounded-3xl border-4 p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="bg-secondary mb-1 h-3 w-3 rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
