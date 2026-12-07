import { BrowserRouter } from "react-router-dom";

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
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";
import { sectionVisible } from "./constants";
import ChatLauncher from "./components/chat/ChatLauncher";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0">
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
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
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        {/* AI assistant: its own chunk, loaded after the page (see ChatLauncher) */}
        <ChatLauncher />
      </div>
    </BrowserRouter>
  );
};

export default App;
