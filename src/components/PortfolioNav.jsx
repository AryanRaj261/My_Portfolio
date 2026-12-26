import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiDownload, FiMail, FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./useTheme";
import { CommandPalette } from "./CommandPalette";
import { contactEmail, githubProfile, linkedInProfile } from "../data/portfolio";

export function PortfolioNav({ activeSection, navItems, scrollProgress }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useTheme();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.65);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const originalOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const mobile = window.matchMedia("(max-width: 700px)");
    const closeOnResize = () => { if (!mobile.matches) setMenuOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    mobile.addEventListener("change", closeOnResize);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      mobile.removeEventListener("change", closeOnResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="portfolio-nav" data-scrolled={scrolled ? "true" : "false"}>
        <a className="portfolio-nav__brand" href="#top" aria-label="Aryan Raj home">AR<span>·</span>RJ</a>
        <nav className="portfolio-nav__links" aria-label="Portfolio navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? "page" : undefined}>{label}</a>)}
        </nav>
        <div className="portfolio-nav__actions">
          <a className="portfolio-nav__availability" href="#contact"><i /> Available for work</a>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
        <CommandPalette onOpen={() => setMenuOpen(false)} />
        <div className="portfolio-nav__mobile-actions"><ThemeToggle theme={theme} setTheme={setTheme} /></div>
        <button ref={menuButtonRef} className="portfolio-nav__menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls={menuOpen ? "mobile-navigation" : undefined} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <FiX /> : <FiMenu />}</button>
        <motion.span className="portfolio-nav__progress" style={{ scaleX: scrollProgress }} aria-hidden="true" />
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav id="mobile-navigation" className="portfolio-nav__sheet" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(100% 0 0 0)" }} transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }} aria-label="Mobile navigation">
            <div className="portfolio-nav__sheet-links">
              {navItems.map(([label, id], index) => <a onClick={() => setMenuOpen(false)} key={id} href={`#${id}`}><small>0{index + 1}</small>{label}</a>)}
            </div>
            <div className="portfolio-nav__sheet-footer">
              <p className="portfolio-nav__sheet-status"><i aria-hidden="true" /> Open to frontend roles &amp; collaborations</p>
              <div className="portfolio-nav__sheet-actions">
                <a href="/Resume.pdf" download onClick={() => setMenuOpen(false)}><FiDownload aria-hidden="true" /> Résumé</a>
                <a href={`mailto:${contactEmail}`} onClick={() => setMenuOpen(false)}><FiMail aria-hidden="true" /> Email</a>
                <a href={githubProfile} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}><FaGithub aria-hidden="true" /> GitHub</a>
                <a href={linkedInProfile} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}><FaLinkedinIn aria-hidden="true" /> LinkedIn</a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
