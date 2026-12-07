import React from "react";

import type { TVideo } from "../../constants/profile";
import { useLang } from "../../i18n/lang";
import { SmartText } from "./SmartText";

/** A video with its poster and caption: nothing is downloaded until the visitor presses play. */
const VideoTile: React.FC<{ video: TVideo }> = ({ video }) => {
  const { t } = useLang();

  return (
    <figure className="min-w-0">
      <video
        src={video.src}
        poster={video.poster}
        controls
        playsInline
        preload="none"
        width={video.width}
        height={video.height}
        aria-label={t(video.caption)}
        className="mx-auto block h-auto max-h-[70vh] w-full rounded-[20px] bg-black object-cover shadow-[0_24px_80px_-24px_rgba(145,94,255,0.65)] ring-1 ring-[#915EFF]/30"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      />
      <figcaption className="text-secondary mt-3 text-[14px] leading-[22px]">
        <SmartText text={video.caption} />
      </figcaption>
    </figure>
  );
};

export default VideoTile;
