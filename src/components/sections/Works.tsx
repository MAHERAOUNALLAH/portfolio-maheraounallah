import React, { useCallback, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { github } from "../../assets";
import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { publicFileExists, SHOW_DRAFTS } from "../../constants/profile";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import Lightbox from "../atoms/Lightbox";
import { TProject, TScreenshot } from "../../types";
import { ui, useLang } from "../../i18n/lang";

/** On the built site, a screenshot whose file is missing from public/projects is skipped. */
const availableShots = (shots: TScreenshot[] = []) =>
  SHOW_DRAFTS ? shots : shots.filter((s) => publicFileExists(s.src));

const ProjectCard: React.FC<
  { index: number; onOpen: (shot: TScreenshot) => void } & TProject
> = ({
  index,
  name,
  description,
  tags,
  image,
  sourceCodeLink,
  screenshots,
  onOpen,
}) => {
  const { t } = useLang();
  const shots = availableShots(screenshots);
  const main = shots[0];

  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        glareEnable
        tiltEnable
        tiltMaxAngleX={30}
        tiltMaxAngleY={30}
        glareColor="#aaa6c3"
      >
        <div className="bg-tertiary w-full rounded-2xl p-5 sm:w-[300px]">
          <div className="relative h-[230px] w-full">
            {main ? (
              <button
                type="button"
                onClick={() => onOpen(main)}
                className="block h-full w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
              >
                <img
                  src={main.src}
                  alt={t(main.alt)}
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={460}
                  style={{ objectPosition: main.position ?? "center" }}
                  className="h-full w-full object-cover"
                />
                <span className="sr-only">{t(ui.openPhoto)}</span>
              </button>
            ) : (
              <img
                src={image}
                alt={t(name)}
                loading="lazy"
                decoding="async"
                width={600}
                height={460}
                className="h-full w-full rounded-2xl object-cover"
              />
            )}
            {sourceCodeLink && (
              <div className="card-img_hover pointer-events-none absolute inset-0 m-3 flex justify-end">
                <a
                  href={sourceCodeLink}
                  target="_blank"
                  rel="noreferrer"
                  title={t(ui.viewSource)}
                  className="black-gradient pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full"
                >
                  <img
                    src={github}
                    alt={t(ui.viewSource)}
                    className="h-1/2 w-1/2 object-contain"
                  />
                </a>
              </div>
            )}
          </div>

          {shots.length > 1 && (
            <ul className="mt-3 flex gap-2">
              {shots.slice(1).map((s) => (
                <li key={s.src} className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onOpen(s)}
                    className="block h-12 w-full overflow-hidden rounded-lg ring-1 ring-[#915EFF]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
                  >
                    <img
                      src={s.src}
                      alt={t(s.alt)}
                      loading="lazy"
                      decoding="async"
                      width={160}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5">
            <h3 className="text-[24px] font-bold text-white">{t(name)}</h3>
            <p className="text-secondary mt-2 text-[14px]">{t(description)}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </p>
            ))}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const { t } = useLang();
  const [lightbox, setLightbox] = useState<TScreenshot | null>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <>
      <Header useMotion={true} {...config.sections.works} />

      <div className="flex w-full">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
        >
          {t(config.sections.works.content)}
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            onOpen={setLightbox}
            {...project}
          />
        ))}
      </div>

      <Lightbox photo={lightbox} onClose={closeLightbox} />
    </>
  );
};

export default SectionWrapper(Works, "projects");
