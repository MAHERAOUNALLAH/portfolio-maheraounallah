import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { visibleDocuments } from "../../constants/profile";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { InternshipCard } from "../atoms/InternshipCard";
import { L, ui, useLang } from "../../i18n/lang";

interface IServiceCard {
  index: number;
  title: L;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, title, icon }) => {
  const { t } = useLang();
  return (
    <Tilt
      glareEnable
      tiltEnable
      tiltMaxAngleX={30}
      tiltMaxAngleY={30}
      glareColor="#aaa6c3"
    >
      <div className="max-w-[250px] w-full xs:w-[250px]">
        <motion.div
          variants={fadeIn("right", "spring", index * 0.5, 0.75)}
          className="green-pink-gradient shadow-card w-full rounded-[20px] p-[1px]"
        >
          <div className="bg-tertiary flex min-h-[280px] flex-col items-center justify-evenly rounded-[20px] px-12 py-5">
            <img
              src={icon}
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />

            <h3 className="text-center text-[20px] font-bold text-white">
              {t(title)}
            </h3>
          </div>
        </motion.div>
      </div>
    </Tilt>
  );
};

/** Only when the video CV card is on the page (file present in public/docs). */
const videoCv = visibleDocuments.find((d) => d.kind === "video");

const PlayIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

const About = () => {
  const { t } = useLang();
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {t(config.sections.about.content)}
      </motion.p>

      {videoCv && (
        <motion.div variants={fadeIn("", "", 0.15, 1)} className="mt-6">
          {/* plain anchor: scrolls to the card, the video only loads when played there */}
          <a
            href={`#${videoCv.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7D45E8] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_8px_30px_-8px_rgba(145,94,255,0.8)] transition-colors hover:bg-[#804dee] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]"
          >
            <PlayIcon />
            {t(ui.watchVideoCv)}
          </a>
        </motion.div>
      )}

      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.75)}
        className="mt-10 max-w-3xl"
      >
        <InternshipCard heading={ui.latestInternship} />
      </motion.div>

      <div className="mt-20 flex flex-wrap gap-10 max-sm:justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.icon} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
