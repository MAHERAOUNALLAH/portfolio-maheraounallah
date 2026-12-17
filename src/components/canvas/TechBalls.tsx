import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrthographicCamera,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";

import { TTechnology } from "../../types";
import { hasWebGL } from "../../utils/webgl";
import { useLang } from "../../i18n/lang";

/**
 * All the tech balls are drawn in ONE canvas.
 *
 * Before, every ball had its own <Canvas>: 16 balls + hero + stars + earth = 19 WebGL
 * contexts, but browsers only allow ~16. Chrome then killed the oldest ones
 * ("Too many active WebGL contexts") and the 3D in the hero and some balls disappeared.
 *
 * The layout stays in HTML (flex-wrap, as before): each <li> is measured and a ball
 * is drawn at the centre of its cell. 1 world unit = 1 CSS pixel (orthographic camera).
 */

const CELL = 112; // px, = h-28 w-28
// The original balls were sized for a 112px canvas with a fov 75 camera at z = 5.
const PX_PER_UNIT = CELL / (2 * 5 * Math.tan(((75 / 2) * Math.PI) / 180));

type TSlot = { x: number; y: number };
type TInteraction = {
  hovered: number;
  /** extra rotation speed per ball (rad/s), added by dragging */
  spin: { x: number; y: number }[];
};

const Ball: React.FC<{
  index: number;
  texture: THREE.Texture;
  slot: TSlot;
  interaction: React.MutableRefObject<TInteraction>;
}> = ({ index, texture, slot, interaction }) => {
  const spinRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    const g = spinRef.current;
    if (!g) return;
    const state = interaction.current;
    const v = state.spin[index];
    const hovered = state.hovered === index;

    g.rotation.y += v.y * delta + (hovered ? delta * 1.2 : 0);
    g.rotation.x += v.x * delta;
    // inertia: the spin given by a drag slowly fades out
    const damping = Math.exp(-2.5 * delta);
    v.x *= damping;
    v.y *= damping;

    const target = hovered ? 1.15 : 1;
    const s = THREE.MathUtils.lerp(
      g.scale.x,
      target,
      1 - Math.exp(-10 * delta)
    );
    g.scale.setScalar(s);
  });

  return (
    <group position={[slot.x, slot.y, 0]} scale={PX_PER_UNIT}>
      <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
        <group ref={spinRef}>
          <mesh scale={2.75}>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color="#fff8eb"
              polygonOffset
              polygonOffsetFactor={-5}
              flatShading
            />
            <Decal
              position={[0, 0, 1]}
              rotation={[2 * Math.PI, 0, 6.25]}
              scale={1}
              map={texture}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
};

const Balls: React.FC<{
  icons: string[];
  slots: TSlot[];
  interaction: React.MutableRefObject<TInteraction>;
}> = ({ icons, slots, interaction }) => {
  const textures = useTexture(icons) as THREE.Texture[];
  return (
    <>
      {slots.map((slot, i) =>
        textures[i] ? (
          <Ball
            key={icons[i]}
            index={i}
            texture={textures[i]}
            slot={slot}
            interaction={interaction}
          />
        ) : null
      )}
    </>
  );
};

const TechBallsCanvas: React.FC<{ technologies: TTechnology[] }> = ({
  technologies,
}) => {
  const { t } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [slots, setSlots] = useState<TSlot[]>([]);
  const [visible, setVisible] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const interaction = useRef<TInteraction>({
    hovered: -1,
    spin: technologies.map(() => ({ x: 0, y: 0 })),
  });
  const drag = useRef<{ index: number; x: number; y: number } | null>(null);
  const icons = useMemo(() => technologies.map((t) => t.icon), [technologies]);

  useEffect(() => setWebglOk(hasWebGL()), []);

  // Measure where each HTML cell is, relative to the centre of the container (y up).
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const box = container.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      setSlots(
        cellRefs.current.map((cell) => {
          if (!cell) return { x: 0, y: 0 };
          const r = cell.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - cx,
            y: -(r.top + r.height / 2 - cy),
          };
        })
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [technologies.length]);

  // Only animate while the section is on screen.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      {
        rootMargin: "200px 0px",
      }
    );
    io.observe(container);
    return () => io.disconnect();
  }, []);

  const onPointerDown = (index: number) => (e: React.PointerEvent) => {
    drag.current = { index, x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const v = interaction.current.spin[d.index];
    v.y += (e.clientX - d.x) * 0.15;
    v.x += (e.clientY - d.y) * 0.15;
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div ref={containerRef} className="relative">
      {webglOk && slots.length === technologies.length && (
        <Canvas
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          frameloop={visible ? "always" : "never"}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setWebglOk(false);
            });
          }}
        >
          <OrthographicCamera makeDefault position={[0, 0, 200]} zoom={1} />
          <ambientLight intensity={0.25} />
          <directionalLight position={[0, 0, 1]} />
          <Suspense fallback={null}>
            <Balls icons={icons} slots={slots} interaction={interaction} />
          </Suspense>
        </Canvas>
      )}

      <ul className="relative flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology, index) => (
          <li
            key={technology.icon}
            ref={(el) => (cellRefs.current[index] = el)}
            className="group relative h-28 w-28 cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerEnter={() => (interaction.current.hovered = index)}
            onPointerLeave={() => {
              if (interaction.current.hovered === index)
                interaction.current.hovered = -1;
            }}
            onPointerDown={onPointerDown(index)}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {/* No WebGL: show the plain logo instead of the 3D ball */}
            {!webglOk && (
              <img
                src={technology.icon}
                alt=""
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-full bg-[#fff8eb] object-contain p-6"
              />
            )}
            <span className="text-secondary pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] opacity-0 transition-opacity group-hover:opacity-100">
              {t(technology.name)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TechBallsCanvas;
