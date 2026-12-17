import { lazy, Suspense, useRef } from "react";

import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { useInView } from "../../utils/useInView";
import { ui, useLang } from "../../i18n/lang";

const TechBallsCanvas = lazy(() => import("../canvas/TechBalls"));

const Tech = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const loadCanvas = useInView(canvasRef, "250px 0px");
  const { t } = useLang();

  return (
    <>
      <Header useMotion={true} {...config.sections.tech} />
      <ul
        aria-label={t(ui.technologies)}
        className="mt-10 flex flex-wrap gap-2"
      >
        {technologies.map((technology) => (
          <li
            key={technology.icon}
            className="rounded-full bg-tertiary px-3 py-1.5 text-sm text-[#dfd9ff]"
          >
            {t(technology.name)}
          </li>
        ))}
      </ul>
      <div ref={canvasRef} aria-hidden="true" className="mt-8 min-h-[280px]">
        {loadCanvas && (
          <Suspense fallback={null}>
            <TechBallsCanvas technologies={technologies} />
          </Suspense>
        )}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
