import React, { useState } from "react";

import { todo, TPhoto } from "../../constants/profile";
import { ui, useLang } from "../../i18n/lang";
import { SmartText } from "./SmartText";

/**
 * A 3:2 photo (3:4 if `portrait`) with a soft purple glow and its caption. Clicking it opens the lightbox.
 * If the file does not exist yet, a visible placeholder (only seen in drafts).
 */
const PhotoTile: React.FC<{
  photo: TPhoto;
  onOpen: (photo: TPhoto) => void;
}> = ({ photo, onOpen }) => {
  const { t } = useLang();
  const [failed, setFailed] = useState(false);
  const aspect = photo.portrait ? "aspect-[3/4]" : "aspect-[3/2]";

  return (
    <figure className="min-w-0">
      {failed ? (
        <div
          className={`bg-black-100 flex ${aspect} w-full items-center justify-center rounded-[20px] p-4 text-center`}
        >
          <SmartText
            text={todo(
              `photo ${photo.src.replace(/^.*?photos\//, "public/photos/")}`
            )}
            className="text-[13px]"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onOpen(photo)}
          className={`group block ${aspect} w-full overflow-hidden rounded-[20px] shadow-[0_24px_80px_-24px_rgba(145,94,255,0.65)] ring-1 ring-[#915EFF]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]`}
        >
          <img
            src={photo.src}
            alt={t(photo.alt)}
            loading="lazy"
            decoding="async"
            width={photo.portrait ? 600 : 1200}
            height={800}
            onError={() => setFailed(true)}
            style={{ objectPosition: photo.position ?? "center" }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <span className="sr-only">{t(ui.openPhoto)}</span>
        </button>
      )}
      <figcaption className="text-secondary mt-3 text-[14px] leading-[22px]">
        <SmartText text={photo.caption} />
      </figcaption>
    </figure>
  );
};

export default PhotoTile;
