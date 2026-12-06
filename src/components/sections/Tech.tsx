import { TechBallsCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

const Tech = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.tech} />
      <div className="mt-12">
        <TechBallsCanvas technologies={technologies} />
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
