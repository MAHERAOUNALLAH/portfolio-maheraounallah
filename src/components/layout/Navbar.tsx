import { useEffect, useState } from "react";

import { styles } from "../../constants/styles";
import { navLinks, GITHUB_URL } from "../../constants";
import { logo, menu, close, github } from "../../assets";
import { config } from "../../constants/config";
import { LANGS, ui, useLang } from "../../i18n/lang";
import { scrollToSection } from "../../utils/scrollToSection";

/** EN | FR switch; the active language is highlighted. */
const LanguageSwitch = () => {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t(ui.language)}
      className="border-secondary/40 flex items-center rounded-full border p-0.5 text-[13px] font-semibold"
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          title={code === lang ? undefined : t(ui.switchTo)}
          onClick={() => setLang(code)}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] ${
            lang === code
              ? "bg-[#7D45E8] text-white"
              : "text-secondary hover:text-white"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
};

const Navbar = () => {
  const [active, setActive] = useState<string | null>();
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
        setActive("");
      }
    };

    window.addEventListener("scroll", handleScroll);

    const navbarHighlighter = () => {
      const sections = document.querySelectorAll("section[id]");

      sections.forEach((current) => {
        const sectionId = current.getAttribute("id");
        // @ts-ignore
        const sectionHeight = current.offsetHeight;
        const sectionTop =
          current.getBoundingClientRect().top - sectionHeight * 0.2;

        if (sectionTop < 0 && sectionTop + sectionHeight > 0) {
          setActive(sectionId);
        }
      });
    };

    window.addEventListener("scroll", navbarHighlighter);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", navbarHighlighter);
    };
  }, []);

  return (
    <nav
      aria-label="Navigation principale"
      className={`${
        styles.paddingX
      } fixed top-0 z-20 flex w-full items-center py-5 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2"
          onClick={() => {
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
          <p className="flex cursor-pointer whitespace-nowrap text-[18px] font-bold text-white">
            {config.html.title}
          </p>
        </a>

        <ul className="hidden list-none flex-row items-center gap-3 xl:flex min-[1420px]:gap-5">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.id ? "text-white" : "text-secondary"
              } cursor-pointer whitespace-nowrap text-[15px] font-medium hover:text-white`}
            >
              <a
                href={`#${nav.id}`}
                onClick={(e) => scrollToSection(e, nav.id)}
              >
                {t(nav.title)}
              </a>
            </li>
          ))}
          <li>
            <LanguageSwitch />
          </li>
          <li>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
            >
              <img
                src={github}
                alt="GitHub"
                className="h-7 w-7 object-contain"
              />
            </a>
          </li>
        </ul>

        <div className="flex flex-1 items-center justify-end gap-4 xl:hidden">
          <LanguageSwitch />
          <button
            type="button"
            aria-label={t(toggle ? ui.closeMenu : ui.openMenu)}
            aria-expanded={toggle}
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              width={28}
              height={28}
              className="h-[28px] w-[28px] object-contain"
            />
          </button>

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } black-gradient absolute right-0 top-20 z-10 mx-4 my-2 min-w-[140px] rounded-xl p-6`}
          >
            <ul className="flex flex-1 list-none flex-col items-start justify-end gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins cursor-pointer text-[16px] font-medium ${
                    active === nav.id ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                  }}
                >
                  <a
                    href={`#${nav.id}`}
                    onClick={(e) => scrollToSection(e, nav.id)}
                  >
                    {t(nav.title)}
                  </a>
                </li>
              ))}
              <li className="font-poppins text-secondary text-[16px] font-medium">
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
