import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";

import type { TPhoto } from "../../constants/profile";
import { ui, useLang } from "../../i18n/lang";

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Simple photo viewer.
 * - closes with Esc, the close button, or a click outside the photo
 * - keeps keyboard focus inside while open, then gives it back to the photo that opened it
 * - locks the page scroll while open
 */
const Lightbox: React.FC<{ photo: TPhoto | null; onClose: () => void }> = ({
  photo,
  onClose,
}) => {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!photo) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return createPortal(
    <motion.div
      role="presentation"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t(ui.photoViewer)}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full max-w-5xl flex-col items-center"
      >
        <img
          src={photo.src}
          alt={t(photo.alt)}
          width={photo.portrait ? 600 : 1200}
          height={800}
          decoding="async"
          className="max-h-[80vh] w-auto max-w-full rounded-[16px] object-contain shadow-[0_24px_80px_-24px_rgba(145,94,255,0.65)]"
        />
        <p className="text-white-100 mt-4 text-center text-[15px]">
          {t(photo.caption)}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t(ui.closeLightbox)}
          className="bg-tertiary absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full text-[22px] leading-none text-white ring-1 ring-[#915EFF]/60 hover:bg-[#1d1836] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] sm:-right-4 sm:-top-4"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </motion.div>,
    document.body
  );
};

export default Lightbox;
