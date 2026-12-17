import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { avatar360 } from "../../constants/profile";
import { ui, useLang } from "../../i18n/lang";

/**
 * 3D avatar of the hero.
 *
 * The turntable video (one full turn) is cut into 100 background-free images packed in
 * sprite sheets (public/avatar/). The angle drives which image is drawn on a <canvas>,
 * with a cross-fade between two neighbouring images so the turn stays smooth.
 *
 * - drag (mouse or finger) to spin it, with inertia
 * - when idle it turns towards the mouse cursor, or sways gently on touch screens
 * - one full intro turn when it first appears
 * - arrow keys rotate it when focused
 * - prefers-reduced-motion: no automatic movement, still draggable
 */

const DEG_PER_PX = 0.55; // drag sensitivity
const RESUME_AFTER = 1800; // ms of calm after a drag before it goes back to idle
const INTRO_MS = 2600; // intro: one full turn
const SWAY_AMP = 28; // deg, idle sway on touch screens
const SWAY_PERIOD = 7000; // ms
const LOOK_AMP = 38; // deg, how far it turns towards the cursor

const wrap180 = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const AvatarTurntable: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const { t } = useLang();
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);

  // Everything the animation loop needs lives in a ref: no React re-render per frame.
  const s = useRef({
    sheets: [] as HTMLImageElement[],
    angle: 0,
    velocity: 0, // deg/s, after a drag
    dragging: false,
    lastX: 0,
    lastMoveT: 0,
    lastInteraction: -Infinity,
    introStart: -1,
    introDone: false,
    lookX: 0, // -1..1, cursor position relative to the avatar
    mouseActive: false,
    visible: true,
    raf: 0,
  });

  // 1. Load the sprite sheets.
  useEffect(() => {
    let cancelled = false;
    Promise.all(avatar360.sheets.map(loadImage))
      .then((imgs) => {
        if (cancelled) return;
        s.current.sheets = imgs;
        setReady(true);
      })
      .catch(() => undefined); // the poster image simply stays in place
    return () => {
      cancelled = true;
    };
  }, []);

  // 2. Animation loop.
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!ready || !canvas || !wrapper) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const st = s.current;

    const { frames, cols, rows } = avatar360;
    const perSheet = cols * rows;
    const fw = st.sheets[0].naturalWidth / cols;
    const fh = st.sheets[0].naturalHeight / rows;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawFrame = (i: number, alpha: number) => {
      const sheet = st.sheets[Math.floor(i / perSheet)];
      const k = i % perSheet;
      ctx.globalAlpha = alpha;
      ctx.drawImage(
        sheet,
        (k % cols) * fw,
        Math.floor(k / cols) * fh,
        fw,
        fh,
        0,
        0,
        canvas.width,
        canvas.height
      );
    };

    const draw = () => {
      const pos = ((((st.angle % 360) + 360) % 360) / 360) * frames;
      const i0 = Math.floor(pos) % frames;
      const i1 = (i0 + 1) % frames;
      const t = pos - Math.floor(pos);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // "lighter" adds the two images: a true blend, colour and transparency alike.
      ctx.globalCompositeOperation = "lighter";
      drawFrame(i0, 1 - t);
      if (t > 0.002) drawFrame(i1, t);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    let last = performance.now();
    if (reduceMotion) st.introDone = true;
    else if (!st.introDone && st.introStart < 0) st.introStart = last;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!st.dragging) {
        const introT = st.introDone ? 1 : (now - st.introStart) / INTRO_MS;
        if (introT >= 1) st.introDone = true;
        if (introT < 1) {
          // intro: one full turn that ends facing the visitor
          st.angle = -360 + 360 * easeOutCubic(introT);
        } else if (Math.abs(st.velocity) > 1) {
          // inertia after a drag
          st.angle += st.velocity * dt;
          st.velocity *= Math.exp(-2.8 * dt);
        } else if (now - st.lastInteraction > RESUME_AFTER) {
          // idle: look at the cursor, or sway gently
          let target = 0;
          if (!reduceMotion) {
            target = st.mouseActive
              ? st.lookX * LOOK_AMP
              : SWAY_AMP * Math.sin((2 * Math.PI * now) / SWAY_PERIOD);
          }
          const diff = wrap180(target - st.angle);
          st.angle += diff * (1 - Math.exp(-2.2 * dt));
        }
      }

      draw();
      if (st.visible) st.raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(st.raf);
      last = performance.now();
      st.raf = requestAnimationFrame(tick);
    };

    // Pause when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      st.visible = entry.isIntersecting;
      if (st.visible) start();
    });
    io.observe(wrapper);

    // Turn towards the mouse (mouse only: on touch screens the idle sway is used).
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = wrapper.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      st.lookX = Math.max(
        -1,
        Math.min(1, (e.clientX - cx) / (window.innerWidth / 2))
      );
      st.mouseActive = true;
    };
    const onLeave = () => (st.mouseActive = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    start();
    return () => {
      cancelAnimationFrame(st.raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [ready, reduceMotion]);

  const endIntro = () => {
    s.current.introDone = true;
    s.current.angle = wrap180(s.current.angle);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    endIntro();
    st.dragging = true;
    st.velocity = 0;
    st.lastX = e.clientX;
    st.lastMoveT = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
    setTouched(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.dragging) return;
    const now = performance.now();
    const dDeg = (e.clientX - st.lastX) * DEG_PER_PX;
    const dt = Math.max((now - st.lastMoveT) / 1000, 0.001);
    st.angle += dDeg;
    st.velocity = 0.7 * st.velocity + 0.3 * (dDeg / dt); // smoothed, for inertia
    st.lastX = e.clientX;
    st.lastMoveT = now;
    st.lastInteraction = now;
  };

  const onPointerUp = () => {
    const st = s.current;
    if (!st.dragging) return;
    st.dragging = false;
    // no fling if the pointer stopped before being released
    if (performance.now() - st.lastMoveT > 80) st.velocity = 0;
    st.lastInteraction = performance.now();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    endIntro();
    const st = s.current;
    st.velocity = e.key === "ArrowRight" ? 240 : -240;
    st.lastInteraction = performance.now();
    setTouched(true);
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className}`}
      style={{
        aspectRatio: `${avatar360.frameWidth} / ${
          avatar360.frameHeight * 1.08
        }`,
      }}
    >
      {/* purple glow behind the avatar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[14%] top-[8%] h-[70%] rounded-full bg-[#915EFF] opacity-25 blur-3xl"
      />

      {/* glowing base the bust stands on */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[16%]">
        <div className="absolute left-1/2 top-1/2 h-[90%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(145,94,255,0.55),rgba(145,94,255,0.12)_60%,transparent)]" />
        <div className="absolute left-1/2 top-1/2 h-[46%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#b794ff]/70 shadow-[0_0_24px_4px_rgba(145,94,255,0.45),inset_0_0_18px_rgba(145,94,255,0.5)]" />
      </div>

      {/* the avatar itself (drag zone) */}
      <div
        role="img"
        aria-label={t(avatar360.label)}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className={`absolute inset-x-0 top-0 h-[92.6%] cursor-grab touch-pan-y select-none rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] active:cursor-grabbing ${
          reduceMotion ? "" : "avatar-float"
        }`}
      >
        <img
          src={avatar360.poster}
          alt=""
          width={avatar360.frameWidth}
          height={avatar360.frameHeight}
          decoding="async"
          draggable={false}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* hint, hidden after the first drag */}
      <p
        aria-hidden="true"
        className={`text-secondary pointer-events-none absolute -bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[13px] transition-opacity duration-700 ${
          ready && !touched ? "opacity-80" : "opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
        </svg>
        {t(ui.dragToRotate)}
      </p>
    </div>
  );
};

export default AvatarTurntable;
