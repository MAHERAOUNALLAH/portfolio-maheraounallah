import React from "react";
import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { textVariant } from "../../utils/motion";
import { Text, useLang } from "../../i18n/lang";

interface IHeader {
  useMotion: boolean;
  p: Text;
  h2: Text;
}

export const Header: React.FC<IHeader> = ({ useMotion, p, h2 }) => {
  const { t } = useLang();
  const content = (
    <>
      <p className={styles.sectionSubText}>{t(p)}</p>
      <h2 className={styles.sectionHeadText}>{t(h2)}</h2>
    </>
  );

  return useMotion === true ? (
    <motion.div variants={textVariant()}>{content}</motion.div>
  ) : (
    content
  );
};
