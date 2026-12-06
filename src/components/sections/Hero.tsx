import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { config } from "../../constants/config";
import AvatarTurntable from "../atoms/AvatarTurntable";

/**
 * Mobile (< md): text, then the 3D avatar, then the scroll hint.
 * Desktop (≥ md): text on the left, 3D avatar on the right.
 *
 * (The desktop PC model of the template was removed from here: two 3D objects
 * fought for attention, and it weighed ~10 MB. To bring it back, render
 * <ComputersCanvas /> from "../canvas" in this section.)
 */
const Hero = () => {
  return (
    <section className="relative mx-auto w-full md:h-screen md:min-h-[640px]">
      <div
        className={`relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center gap-10 pt-[120px] ${styles.paddingX} md:flex-row md:justify-between md:gap-8 md:pb-16 md:pt-[80px]`}
      >
        <div className="flex w-full min-w-0 flex-1 flex-row items-start gap-5">
          <div className="mt-5 flex flex-col items-center justify-center">
            <div className="h-5 w-5 rounded-full bg-[#915EFF]" />
            <div className="violet-gradient h-40 w-1 sm:h-80" />
          </div>

          <div className="min-w-0">
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hi, I'm <span className="text-[#915EFF]">{config.hero.name}</span>
            </h1>
            <p className={`${styles.heroSubText} text-white-100 mt-2`}>
              {config.hero.p[0]} <br className="hidden sm:block" />
              {config.hero.p[1]}
            </p>
            <p className="text-secondary mt-4 max-w-xl text-[14px] sm:text-[17px] sm:leading-[28px]">
              {config.hero.intro}
            </p>
          </div>
        </div>

        <AvatarTurntable className="hero-avatar shrink-0" />
      </div>

      <div className="relative z-10 flex w-full items-center justify-center pb-10 pt-14 md:absolute md:bottom-8 md:pb-0 md:pt-0">
        <a href="#about" aria-label="Scroll to About">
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
