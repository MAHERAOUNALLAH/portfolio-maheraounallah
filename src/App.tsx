import { lazy, Suspense, useRef } from "react";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  Beyond,
  Activities,
  Certifications,
  Creative,
  Documents,
} from "./components";
import { sectionVisible } from "./constants";
import ChatLauncher from "./components/chat/ChatLauncher";
import { useInView } from "./utils/useInView";

const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

const ContactScene = () => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const showStars = useInView(sceneRef, "300px 0px");

  return (
    <div ref={sceneRef} className="relative z-0">
      <Contact />
      {showStars && (
        <Suspense fallback={null}>
          <StarsCanvas />
        </Suspense>
      )}
    </div>
  );
};

const App = () => {
  return (
    <div className="bg-primary relative z-0">
      <header className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
        <Navbar />
        <Hero />
      </header>
      <main id="main-content" tabIndex={-1}>
        <About />
        <Experience />
        {sectionVisible.certifications && <Certifications />}
        <Tech />
        <Works />
        {sectionVisible.activities && <Activities />}
        {sectionVisible.creative && <Creative />}
        {sectionVisible.beyond && <Beyond />}
        {sectionVisible.documents && <Documents />}
        {/* <Feedbacks /> — hidden until real testimonials are added in src/constants/index.ts */}
        <ContactScene />
      </main>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-secondary">
        <p>Développeur logiciel &amp; IA à Nabeul, Tunisie</p>
        <nav
          aria-label="Liens externes"
          className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2"
        >
          <a
            className="hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF]"
            href="https://github.com/MAHERAOUNALLAH/portfolio-maheraounallah"
            target="_blank"
            rel="noreferrer"
          >
            GitHub – code du portfolio
          </a>
          <a
            className="hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF]"
            href="https://www.linkedin.com/in/maher-aounallah"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn – Maher Aounallah
          </a>
        </nav>
        <p className="mt-4">© Maher Aounallah</p>
      </footer>
      {/* AI assistant: its own chunk, loaded after the page (see ChatLauncher) */}
      <ChatLauncher />
    </div>
  );
};

export default App;
