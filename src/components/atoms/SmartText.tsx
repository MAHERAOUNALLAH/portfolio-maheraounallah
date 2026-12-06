import React from "react";

import { isPlaceholder } from "../../constants/profile";

interface ISmartText {
  text: string;
  className?: string;
  as?: "p" | "span" | "h3" | "h4";
}

/** Affiche un texte ; s'il s'agit d'un placeholder "[À COMPLÉTER : ...]", il est surligné en ambre. */
export const SmartText: React.FC<ISmartText> = ({
  text,
  className = "",
  as: Tag = "span",
}) => (
  <Tag
    className={
      isPlaceholder(text)
        ? `${className} rounded border border-dashed border-amber-400/70 bg-amber-400/10 px-1 !text-amber-300`
        : className
    }
  >
    {text}
  </Tag>
);
