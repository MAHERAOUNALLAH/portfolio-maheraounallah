import { motion } from "framer-motion";

import { styles } from "../constants/styles";

interface Props {
  Component: React.ElementType;
  idName: string;
}

const SectionWrapper = (
  Component: Props["Component"],
  idName: Props["idName"]
) =>
  function HOC() {
    return (
      <motion.section
        initial="hidden"
        whileInView="show"
        // "some" + marge : déclenche même pour les sections plus hautes que l'écran (mobile)
        viewport={{ once: true, amount: "some", margin: "0px 0px -15% 0px" }}
        // scroll-mt: a menu link lands with the section header just under the fixed navbar
        className={`${styles.padding} relative z-0 mx-auto max-w-7xl scroll-mt-8`}
        id={idName}
      >
        <span className="hash-span">&nbsp;</span>

        <Component />
      </motion.section>
    );
  };

export default SectionWrapper;
