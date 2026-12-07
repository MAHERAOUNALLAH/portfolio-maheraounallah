import React from "react";

import { devoteamInternship } from "../../constants/profile";
import { Text, ui, useLang } from "../../i18n/lang";

/**
 * Résumé du dernier stage (Devoteam 2026), lu depuis la source unique `devoteamInternship`.
 * Utilisé dans About et Documents : le contenu est identique à la section Experience.
 */
export const InternshipCard: React.FC<{ heading: Text }> = ({ heading }) => {
  const { t } = useLang();
  return (
    <div className="green-pink-gradient shadow-card rounded-[20px] p-[1px]">
      <div className="bg-tertiary rounded-[20px] p-6 sm:p-8">
        <p className="text-secondary text-[14px] uppercase tracking-wider">
          {t(heading)}
        </p>
        <h3 className="mt-2 text-[20px] font-bold text-white sm:text-[24px]">
          {t(devoteamInternship.role)}
        </h3>
        <p className="text-secondary text-[16px] font-semibold">
          {devoteamInternship.company} — {devoteamInternship.location} ·{" "}
          {t(devoteamInternship.period)}
        </p>

        <ul className="ml-5 mt-4 list-disc space-y-2">
          {devoteamInternship.missions.map((mission) => (
            <li
              key={mission.en}
              className="text-white-100 pl-1 text-[14px] tracking-wider"
            >
              {t(mission)}
            </li>
          ))}
        </ul>

        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label={t(ui.technologies)}
        >
          {devoteamInternship.technologies.map((tech) => (
            <li
              key={tech}
              className="bg-black-100 rounded-full px-3 py-1 text-[13px] text-[#dfd9ff]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
