import React from "react";

import { TLink, visibleLinks } from "../../constants/profile";
import { ui, useLang } from "../../i18n/lang";
import { SmartText } from "./SmartText";

export const linkButton =
  "inline-flex items-center justify-center rounded-xl px-4 py-2 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]";

/**
 * Buttons under a card (certificate, source code…). On the built site a link whose URL is
 * still a placeholder, or whose file is missing from public/, is not shown.
 */
export const CardLinks: React.FC<{ links?: TLink[]; className?: string }> = ({
  links,
  className = "mt-6",
}) => {
  const { t } = useLang();
  const shown = visibleLinks(links);
  if (shown.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {shown.map((link) =>
        link.url.startsWith("[") ? (
          // draft only: the URL itself is a placeholder
          <SmartText
            key={link.label.en}
            text={link.url}
            className="text-[13px]"
          />
        ) : (
          <a
            key={link.label.en}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className={`${linkButton} bg-black-100 text-white hover:bg-[#1d1836]`}
          >
            {t(link.label)}
            <span className="sr-only"> {t(ui.opensInNewTab)}</span>
          </a>
        )
      )}
    </div>
  );
};
