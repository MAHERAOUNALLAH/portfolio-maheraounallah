import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { config } from "../../constants/config";
import {
  draftField,
  visibleActivities,
  TActivity,
  TPhoto,
} from "../../constants/profile";
import { revealOnScroll, useReveal } from "../../utils/useReveal";
import { Header } from "../atoms/Header";
import { SmartText } from "../atoms/SmartText";
import PhotoTile from "../atoms/PhotoTile";
import Lightbox from "../atoms/Lightbox";
import { CardLinks } from "../atoms/CardLinks";

/** One large card per activity; photos alternate left / right on desktop. */
const ActivityCard: React.FC<{
  activity: TActivity;
  index: number;
  onOpen: (photo: TPhoto) => void;
}> = ({ activity, index, onOpen }) => {
  const reveal = useReveal();
  const flip = index % 2 === 1;
  const twoPhotos = activity.photos.length > 1;
  // a single vertical photo stays narrow instead of filling the whole column
  const singlePortrait = !twoPhotos && activity.photos[0]?.portrait === true;
  // a role still to be written is hidden on the built site (the card stays)
  const role = draftField(activity.role);

  return (
    <motion.li
      {...revealOnScroll}
      variants={reveal("up")}
      className="green-pink-gradient shadow-card rounded-[24px] p-[1px]"
    >
      <article className="bg-tertiary grid items-center gap-8 rounded-[23px] p-5 sm:p-8 md:grid-cols-5 md:gap-10">
        <div
          className={`grid gap-5 md:col-span-3 ${
            twoPhotos ? "sm:grid-cols-2" : ""
          } ${singlePortrait ? "mx-auto w-full max-w-[340px]" : ""} ${
            flip ? "md:order-2" : ""
          }`}
        >
          {activity.photos.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} onOpen={onOpen} />
          ))}
        </div>

        <div className="min-w-0 md:col-span-2">
          <SmartText
            as="p"
            text={activity.date}
            className="text-secondary text-[13px] uppercase tracking-wider"
          />
          <SmartText
            as="h3"
            text={activity.title}
            className="mt-2 text-[24px] font-bold leading-tight text-white sm:text-[28px]"
          />
          {role && (
            <SmartText
              as="p"
              text={role}
              className="mt-2 text-[15px] font-semibold text-[#dfd9ff]"
            />
          )}
          <SmartText
            as="p"
            text={activity.description}
            className="text-white-100 mt-4 text-[15px] leading-[26px] sm:text-[16px] sm:leading-[28px]"
          />
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
            {activity.tags.map((tag) => (
              <li key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </li>
            ))}
          </ul>
          <CardLinks links={activity.links} />
        </div>
      </article>
    </motion.li>
  );
};

const Activities = () => {
  const [lightbox, setLightbox] = useState<TPhoto | null>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <>
      <Header useMotion={true} {...config.sections.activities} />

      <ol className="mt-12 flex flex-col gap-10">
        {visibleActivities.map((activity, index) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            index={index}
            onOpen={setLightbox}
          />
        ))}
      </ol>

      <Lightbox photo={lightbox} onClose={closeLightbox} />
    </>
  );
};

export default SectionWrapper(Activities, "activities");
