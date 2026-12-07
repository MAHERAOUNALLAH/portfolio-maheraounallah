import React from "react";

import { isPlaceholder } from "../../constants/profile";
import { Text, useLang } from "../../i18n/lang";

interface ISmartText {
  text: Text;
  className?: string;
  as?: "p" | "span" | "h3" | "h4";
}

/**
 * Affiche un texte dans la langue choisie ; s'il s'agit d'un placeholder
 * "[À COMPLÉTER : ...]", il est surligné en ambre.
 */
export const SmartText: React.FC<ISmartText> = ({
  text,
  className = "",
  as: Tag = "span",
}) => {
  const { t } = useLang();
  return (
    <Tag
      className={
        isPlaceholder(text)
          ? `${className} rounded border border-dashed border-amber-400/70 bg-amber-400/10 px-1 !text-amber-300`
          : className
      }
    >
      {t(text)}
    </Tag>
  );
};
