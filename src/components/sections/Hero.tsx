import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { ComputersCanvas } from "../canvas";
import { config } from "../../constants/config";
import AvatarVideo from "../atoms/AvatarVideo";

/**
 * Mobile (< md) : texte → avatar centré → PC 3D, empilés.
 * Ordinateur (≥ md) : texte à gauche, avatar à droite, PC 3D en plein fond de section.
 */
const Hero = () => {
  return (
    <section className="relative mx-auto min-h-screen w-full md:h-screen">
      <div
        className={`pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-col gap-8 pt-[120px] ${styles.paddingX} md:absolute md:inset-x-0 md:top-[120px] md:flex-row md:items-start md:justify-between md:pt-0`}
      >
        <div className="flex min-w-0 flex-1 flex-row items-start gap-5">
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

        <AvatarVideo className="hero-avatar mx-auto shrink-0 md:mx-0" />
      </div>

      {/* PC 3D : bloc sous l'avatar sur mobile, plein fond sur ordinateur */}
      <div className="relative h-[340px] w-full md:absolute md:inset-0 md:h-full">
        <ComputersCanvas />
      </div>

      <div className="relative z-10 flex w-full items-center justify-center pb-10 pt-2 md:absolute md:bottom-10 md:pb-0 md:pt-0">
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
