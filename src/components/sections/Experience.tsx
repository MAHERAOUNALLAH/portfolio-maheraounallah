import React from "react";

import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { TExperience } from "../../types";
import { config } from "../../constants/config";
import { useLang } from "../../i18n/lang";

const ExperienceCard: React.FC<TExperience> = (experience) => {
  const { t } = useLang();
  return (
    <li className="relative pb-12 pl-9 last:pb-0 sm:pl-12">
      <span
        aria-hidden="true"
        className="absolute -left-[29px] top-1 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#050816]"
        style={{ background: experience.iconBg }}
      >
          <img
            src={experience.icon}
            alt={t(experience.companyName)}
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="h-[60%] w-[60%] object-contain"
          />
      </span>
      <article className="bg-tertiary rounded-2xl p-6 sm:p-8">
        <time className="text-secondary text-[13px] uppercase tracking-wider">
          {t(experience.date)}
        </time>
        <h3 className="mt-2 text-[22px] font-bold text-white sm:text-[24px]">
          {t(experience.title)}
        </h3>
        <p className="text-secondary mt-1 text-[16px] font-semibold">
          {t(experience.companyName)}
        </p>

        <ul className="ml-5 mt-5 list-disc space-y-2">
          {experience.points.map((point, index) => (
            <li
              key={`experience-point-${index}`}
              className="text-white-100 pl-1 text-[14px] tracking-wider"
            >
              {t(point)}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
};

const Experience = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.experience} />

      <div className="mt-16 ml-7 border-l border-[#915EFF]/60 sm:ml-8">
        <ol aria-label="Expériences et formation">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} {...experience} />
          ))}
        </ol>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
