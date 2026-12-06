import React from "react";

import { dotcomInternship } from "../../constants/profile";

/**
 * Résumé du stage Dotcom 2025, lu depuis la source unique `dotcomInternship`.
 * Utilisé dans About et Documents : le contenu est identique à la section Experience.
 */
export const InternshipCard: React.FC<{ heading: string }> = ({ heading }) => (
  <div className="green-pink-gradient shadow-card rounded-[20px] p-[1px]">
    <div className="bg-tertiary rounded-[20px] p-6 sm:p-8">
      <p className="text-secondary text-[14px] uppercase tracking-wider">
        {heading}
      </p>
      <h3 className="mt-2 text-[20px] font-bold text-white sm:text-[24px]">
        {dotcomInternship.role}
      </h3>
      <p className="text-secondary text-[16px] font-semibold">
        {dotcomInternship.company} — {dotcomInternship.location} ·{" "}
        {dotcomInternship.period}
      </p>

      <ul className="ml-5 mt-4 list-disc space-y-2">
        {dotcomInternship.missions.map((mission) => (
          <li
            key={mission}
            className="text-white-100 pl-1 text-[14px] tracking-wider"
          >
            {mission}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {dotcomInternship.technologies.map((tech) => (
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
