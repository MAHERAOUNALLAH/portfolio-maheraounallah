import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { avatarVideo } from "../../constants/profile";

/**
 * Masque radial : opaque au centre, totalement transparent avant les bords.
 * "closest-side" fait toucher l'ellipse aux 4 bords → aucun coin ni bord rectangulaire visible.
 */
const MASK = "radial-gradient(ellipse closest-side at 50% 50%, #000 58%, transparent 100%)";
const maskStyle: React.CSSProperties = {
  WebkitMaskImage: MASK,
  maskImage: MASK,
};

const AvatarVideo: React.FC<{ className?: string }> = ({ className = "" }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const wrapper = wrapperRef.current;
    if (!video || !wrapper || reduceMotion) return;

    // React ne pose pas toujours l'attribut `muted` dans le DOM : indispensable
    // pour l'autoplay sur Safari iOS.
    video.muted = true;
    video.defaultMuted = true;

    // Si l'autoplay est refusé, la vidéo reste sur son poster (aucune erreur visible).
    const tryPlay = () => video.play().catch(() => undefined);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.15 }
    );
    observer.observe(wrapper);

    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div
      ref={wrapperRef}
      className={`relative max-w-[590px] ${className}`}
      style={{ aspectRatio: `${avatarVideo.width} / ${avatarVideo.height}` }}
    >
      {/* Halo violet derrière l'avatar */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[#915EFF] opacity-25 blur-3xl"
      />

      {reduceMotion ? (
        <img
          src={avatarVideo.poster}
          alt={avatarVideo.label}
          width={avatarVideo.width}
          height={avatarVideo.height}
          decoding="async"
          className="relative h-full w-full object-cover"
          style={maskStyle}
        />
      ) : (
        <video
          ref={videoRef}
          className="relative h-full w-full object-cover"
          style={maskStyle}
          poster={avatarVideo.poster}
          width={avatarVideo.width}
          height={avatarVideo.height}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label={avatarVideo.label}
        >
          <source src={avatarVideo.webm} type="video/webm" />
          <source src={avatarVideo.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
};

export default AvatarVideo;
