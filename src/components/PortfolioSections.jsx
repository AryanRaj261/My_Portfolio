import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowDownRight, FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail, FiPause, FiPhone, FiPlay } from "react-icons/fi";
import portrait from "../assets/avatar.webp";
import { ContactForm } from "./ContactForm";
import { PortfolioChatbot } from "./PortfolioChatbot";
import { PortfolioNav } from "./PortfolioNav";
import { ProjectActionModal } from "./ProjectActionModal";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { ScrollRail } from "./ScrollRail";
import { LiveClock } from "./LiveClock";
import { copyToClipboard } from "../lib/clipboard";
import {
  contactEmail,
  contactPhone,
  contactPhoneHref,
  credentialDetails,
  documentedBuilds,
  education,
  experience,
  githubProfile,
  linkedInProfile,
  portfolioRepository,
  projects,
  siteUrl,
  technicalSkills,
} from "../data/portfolio";

const navItems = [
  ["About", "about"],
  ["Work", "work"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

const HeroSculpture = lazy(() => import("./HeroSculpture").then((module) => ({ default: module.HeroSculpture })));
const ContactDepthCanvas = lazy(() => import("./ContactDepthCanvas").then((module) => ({ default: module.ContactDepthCanvas })));

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 36, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      style={{ transformPerspective: 900, transformOrigin: "50% 100%" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PortfolioSections() {
  const [activeProject, setActiveProject] = useState(0);
  const [prevProject, setPrevProject] = useState(null);
  const [slideDirection, setSlideDirection] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [workFocused, setWorkFocused] = useState(false);
  const [slideTick, setSlideTick] = useState(0);
  const swipeStartRef = useRef(null);
  const swipedRef = useRef(false);
  const slideTimerRef = useRef(0);
  const [activeSection, setActiveSection] = useState("top");
  const [motionPaused, setMotionPaused] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(0);
  const [showSculpture, setShowSculpture] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 801px)").matches);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const currentProject = projects[activeProject];
  const selectProject = (index, explicitDirection) => {
    const nextIndex = (index + projects.length) % projects.length;
    if (nextIndex === activeProject) return;
    const inferredDirection = explicitDirection ?? (nextIndex > activeProject ? 1 : -1);
    setSlideDirection(inferredDirection);
    if (!reduceMotion) {
      setPrevProject(projects[activeProject]);
      window.clearTimeout(slideTimerRef.current);
      slideTimerRef.current = window.setTimeout(() => setPrevProject(null), 640);
    } else {
      setPrevProject(null);
    }
    setActiveProject(nextIndex);
    setSlideTick((t) => t + 1);
  };
  const autoplayActive = projects.length > 1 && !reduceMotion && !autoplayPaused && !modalOpen && !workFocused;
  const autoplayActiveRef = useRef(autoplayActive);
  useEffect(() => {
    autoplayActiveRef.current = autoplayActive;
  }, [autoplayActive]);
  useEffect(() => {
    if (!autoplayActive) return undefined;
    const timer = window.setTimeout(() => {
      if (!autoplayActiveRef.current) return;
      const nextIndex = (activeProject + 1) % projects.length;
      setSlideDirection(1);
      setPrevProject(projects[activeProject]);
      window.clearTimeout(slideTimerRef.current);
      slideTimerRef.current = window.setTimeout(() => setPrevProject(null), 640);
      setActiveProject(nextIndex);
      setSlideTick((t) => t + 1);
    }, 7500);
    return () => window.clearTimeout(timer);
  }, [autoplayActive, activeProject, slideTick]);
  const imageSlideVariants = {
    enter: (dir) => (reduceMotion ? { opacity: 1 } : {
      opacity: 1,
      x: dir > 0 ? "11%" : "-11%",
      z: -48,
      rotateY: dir > 0 ? 11 : -11,
      scale: 1.07,
      clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
    }),
    center: {
      opacity: 1,
      x: "0%",
      z: 0,
      rotateY: 0,
      scale: 1,
      clipPath: "inset(0 0% 0 0%)",
      transition: reduceMotion
        ? { duration: 0 }
        : {
          duration: 0.72,
          ease: [0.22, 1, 0.36, 1],
        },
    },
  };
  const contentSlideVariants = {
    enter: (dir) => (reduceMotion ? { opacity: 1 } : {
      opacity: 0,
      x: dir > 0 ? 44 : -44,
      rotateX: 5,
      rotateY: dir > 0 ? 4 : -4,
    }),
    center: {
      opacity: 1,
      x: 0,
      rotateX: 0,
      rotateY: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : {
          duration: 0.52,
          delay: 0.08,
          ease: [0.22, 1, 0.36, 1],
          staggerChildren: 0.025,
          delayChildren: 0.08,
        },
    },
  };
  const detailItemVariants = {
    enter: (dir) => (reduceMotion ? { opacity: 1 } : { opacity: 0, x: dir > 0 ? 18 : -18, y: 8, z: -20 }),
    center: {
      opacity: 1,
      x: 0,
      y: 0,
      z: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.44, ease: [0.16, 1, 0.3, 1] },
    },
  };
  const copyEmail = async () => {
    await copyToClipboard(contactEmail);
    setCopiedEmail(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  useEffect(() => () => {
    window.clearTimeout(copyTimerRef.current);
    window.clearTimeout(slideTimerRef.current);
  }, []);
  const handleProjectKeyDown = (event, index) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -index, End: projects.length - 1 - index };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const delta = keys[event.key];
    const nextIndex = (index + delta + projects.length) % projects.length;
    selectProject(nextIndex, delta >= 0 ? 1 : -1);
    document.getElementById(`project-tab-${nextIndex}`)?.focus();
  };
  const handleStageTouchStart = (event) => {
    if (projects.length <= 1 || event.touches.length !== 1) return;
    swipeStartRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    swipedRef.current = false;
  };
  const handleStageTouchEnd = (event) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swipedRef.current = true;
      selectProject(activeProject + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }
  };

  useEffect(() => {
    const media = window.matchMedia("(min-width: 801px)");
    const update = () => setShowSculpture(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const ids = ["top", "about", "work", "builds", "experience", "contact"];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    let raf = 0;

    const updateActive = () => {
      raf = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 60) {
        setActiveSection("contact");
        return;
      }
      const probe = window.innerHeight * 0.35;
      let current = elements[0]?.id ?? "top";
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= probe) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="portfolio">
      <div className="noise" aria-hidden="true" />
      <a className="skip-link" href="#content">Skip to content</a>
      <PortfolioNav activeSection={activeSection} navItems={navItems} scrollProgress={scrollProgress} />
      <ScrollRail activeSection={activeSection} scrollYProgress={scrollProgress} />

      <section id="top" className="hero" aria-labelledby="hero-title" data-motion-paused={motionPaused}>
        <div className="hero-atmosphere" aria-hidden="true"><span className="hero-atmosphere__glow" /><span className="hero-atmosphere__ring" /><span className="hero-atmosphere__orbit" /><span className="hero-depth"><span className="hero-depth__rings" /></span></div>
        {showSculpture && !reduceMotion && <SceneErrorBoundary><Suspense fallback={null}><HeroSculpture paused={motionPaused} /></Suspense></SceneErrorBoundary>}
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25, duration: .6 }}><i /> Frontend developer · India</motion.p>
          <h1 id="hero-title" aria-label="FRONTENDS WITH A POINT OF VIEW."><span aria-hidden="true"><span className="hero-word"><span style={{ "--word-index": 0 }}>FRONTENDS</span></span>{" "}<span className="hero-word"><span style={{ "--word-index": 1 }}>WITH</span></span><br /><em><span className="hero-word"><span style={{ "--word-index": 2 }}>A</span></span>{" "}<span className="hero-word"><span style={{ "--word-index": 3 }}>POINT</span></span>{" "}<span className="hero-word"><span style={{ "--word-index": 4 }}>OF</span></span>{" "}<span className="hero-word"><span style={{ "--word-index": 5 }}>VIEW.</span></span></em></span></h1>
          <motion.p className="hero-body" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45, duration: .75 }}>I’m Aryan Raj, a frontend developer building responsive interfaces with clear hierarchy, thoughtful interaction and dependable implementation.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .58, duration: .65 }}><a className="hero-actions__primary" href="#work">View selected work</a><a className="hero-actions__secondary" href={`mailto:${contactEmail}`}><FiMail /> Email Aryan</a></motion.div>
          <div className="hero-quick-info"><span>React · JavaScript · Responsive UI</span><a href="/Resume.pdf" download><FiDownload aria-hidden="true" /> Download résumé</a></div>
          <motion.a className="hero-explore" href="#work" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .95, duration: .5 }}>Explore selected work <FiArrowDownRight /></motion.a>
        </div>
        <div className="hero-portrait"><motion.img src={portrait} alt="Aryan Raj" fetchPriority="high" decoding="async" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .9, delay: .3 }} /></div>
        {!reduceMotion && <button className="hero-motion-control" type="button" onClick={() => setMotionPaused((paused) => !paused)} aria-pressed={motionPaused} aria-label={motionPaused ? "Resume background motion" : "Pause background motion"}>{motionPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button>}
        <div className="hero-name" aria-hidden="true">ARYAN</div>
        <div className="hero-bottom"><span>Scroll to enter</span><span className="hero-bottom__line" /><span>01 — 05</span></div>
      </section>

      <div className="kinetic-marquee" aria-label="Core capabilities">
        <div className="kinetic-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} className="kinetic-marquee__group" aria-hidden={dup === 1 ? "true" : undefined}>
              {[
                "ReactJs",
                "Next.js",
                "TypeScript",
                "FastAPI",
                "Salesforce CRM",
                "Python & ML",
                "SQL",
                "Bootstrap",
                "Responsive UI",
                "Three.js 3D",
              ].map((item) => (
                <span key={`${dup}-${item}`} className="kinetic-marquee__item">
                  {item}
                  <i aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div id="content">
      <section id="about" className="about section" aria-labelledby="about-title">
        <div className="about-depth-layer" aria-hidden="true">
          <span className="about-depth-orb" />
          <span className="about-depth-watermark">APPROACH</span>
        </div>
        <Reveal><p className="eyebrow eyebrow--dark">01 / Approach</p></Reveal>
        <div className="about-grid">
          <Reveal><h2 id="about-title">DESIGN WITH<br /><em>INTENTION.</em></h2></Reveal>
          <Reveal className="about-copy" delay={.1}><p>I build interfaces that are easy to understand and satisfying to use. The visual choices support the content instead of competing with it.</p><p>My current work centres on React, responsive layouts and the practical details that make a frontend feel finished.</p><a className="line-link" href="/Resume.pdf" download>Download résumé <FiDownload /></a></Reveal>
        </div>
        <Reveal className="skill-strip" delay={.18}>{technicalSkills.map((skill) => <span key={skill}>{skill}</span>)}</Reveal>
        <Reveal className="about-highlights" delay={.24}>
          <article><strong>{String(projects.length).padStart(2, "0")} Live Flagship Builds</strong><span>Open-source web &amp; AI apps</span></article>
          <article><strong>{experience.company} {experience.role}</strong><span>{experience.period}</span></article>
          <article><strong>B.Tech IT · 8.67 CGPA</strong><span>KIIT · 2020–2024</span></article>
          <article><strong>OCI 2025 Certified</strong><span>AI Foundations Associate</span></article>
        </Reveal>
      </section>

      <section
        id="work"
        className="work section work--split"
        aria-labelledby="work-title"
        data-autoplay={autoplayActive ? "running" : "paused"}
        onMouseEnter={() => setWorkFocused(true)}
        onMouseLeave={() => setWorkFocused(false)}
        onFocusCapture={() => setWorkFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setWorkFocused(false);
        }}
      >
        <div className="work-depth-layer" aria-hidden="true">
          <span className="work-depth-grid" />
          <span className="work-depth-ring" />
          <span className="work-depth-watermark">SHOWCASE</span>
          <span className="work-depth-orb work-depth-orb--a" />
          <span className="work-depth-orb work-depth-orb--b" />
        </div>

        <Reveal className="work-header">
          <div className="work-header__title">
            <p className="eyebrow">02 / Selected work</p>
            <p className="work-header__sub">{projects.length > 1 ? "Featured open-source builds · switch or click to explore" : "Featured repository · click showcase for options"}</p>
          </div>

          {projects.length > 1 && (
            <div className="work-toolbar">
              <div className="work-switcher" role="tablist" aria-label="Selected projects" aria-orientation="horizontal">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    id={`project-tab-${index}`}
                    role="tab"
                    aria-controls="project-panel"
                    aria-selected={index === activeProject}
                    tabIndex={index === activeProject ? 0 : -1}
                    onKeyDown={(event) => handleProjectKeyDown(event, index)}
                    onClick={() => selectProject(index)}
                    className={`work-switcher__tab${index === activeProject ? " is-active" : ""}`}
                  >
                    <span className="work-switcher__num" aria-hidden="true">{project.id}</span>
                    <span className="work-switcher__name">{project.name}</span>
                    {index === activeProject && (
                      <motion.span
                        className="work-switcher__bg"
                        layoutId="active-project-plate"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {index === activeProject && (
                      <motion.span
                        className="project-tabs__scanner"
                        layoutId="active-project-scanner"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="work-toolbar__actions">
                <div className="work-nav-arrows">
                  <motion.button
                    type="button"
                    className="project-arrows__prev"
                    whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                    onClick={() => selectProject(activeProject - 1, -1)}
                    aria-label="Previous project"
                  >←</motion.button>
                  <motion.button
                    type="button"
                    className="project-arrows__next"
                    whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                    onClick={() => selectProject(activeProject + 1, 1)}
                    aria-label="Next project"
                  >→</motion.button>
                </div>
                {!reduceMotion && (
                  <button
                    type="button"
                    className="work-autoplay-btn"
                    onClick={() => setAutoplayPaused((paused) => !paused)}
                    aria-pressed={autoplayPaused}
                    aria-label={autoplayPaused ? "Resume project auto-slide" : "Pause project auto-slide"}
                  >
                    {autoplayPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
                    <span>{autoplayPaused ? "Play" : "Auto"}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </Reveal>

        <Reveal className="project-stage-wrap">
          <div
            className="project-stage project-stage--split"
            role="button"
            tabIndex={0}
            aria-label={`Open ${currentProject.name} options`}
            onTouchStart={handleStageTouchStart}
            onTouchEnd={handleStageTouchEnd}
            onClick={(event) => {
              if (swipedRef.current) {
                swipedRef.current = false;
                return;
              }
              if (event.target.closest("a, button")) return;
              setModalOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (projects.length > 1 && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
                event.preventDefault();
                const dir = event.key === "ArrowRight" ? 1 : -1;
                selectProject(activeProject + dir, dir);
                return;
              }
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setModalOpen(true);
              }
            }}
          >
            <div className="project-stage-inner">
              <span className="project-stage-glare" aria-hidden="true" />

              <div className="work-split-grid">
                {/* Left: Browser-window mockup with 3D curtain-swing preview */}
                <div className="project-image">
                  <div className="project-image__3d">
                    <div className="work-browser">
                      <div className="work-browser__bar" aria-hidden="true">
                        <span className="work-browser__dots"><i /><i /><i /></span>
                        <span className="work-browser__url">
                          {(currentProject.liveUrl || currentProject.repositoryUrl || "").replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </span>
                        <span className="work-browser__index">{currentProject.id} / {String(projects.length).padStart(2, "0")}</span>
                      </div>
                      <div className="project-image__frame">
                        {prevProject && !reduceMotion && (
                          <motion.div
                            key={`prev-img-${prevProject.id}-${currentProject.id}`}
                            className="project-image__slide"
                            aria-hidden="true"
                            initial={{ x: "0%", z: 0, rotateY: 0, scale: 1, opacity: 1 }}
                            animate={{ x: slideDirection > 0 ? "-8%" : "8%", z: -60, rotateY: slideDirection > 0 ? -11 : 11, scale: 0.94, opacity: 0.45 }}
                            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <img src={prevProject.image} alt="" decoding="async" />
                          </motion.div>
                        )}
                        <motion.div
                          key={currentProject.id}
                          className="project-image__slide"
                          custom={slideDirection}
                          variants={imageSlideVariants}
                          initial={prevProject ? "enter" : false}
                          animate="center"
                        >
                          <img src={currentProject.image} alt={currentProject.name + " project preview"} decoding="async" />
                        </motion.div>
                        {!reduceMotion && <span key={`sheen-${currentProject.id}`} className="project-image__sheen" aria-hidden="true" />}
                        {!reduceMotion && <span key={`pulse-${currentProject.id}`} className="project-image__pulse" aria-hidden="true" />}
                        <span className="project-image__wash" />
                      </div>
                    </div>

                    <div className="project-image__hud">
                      <span className="project-image__hint" aria-hidden="true">Explore options <FiArrowUpRight /></span>
                      {projects.length > 1 && (
                        <div className="project-image__dots" aria-hidden="true">
                          {projects.map((project, index) => (
                            <span key={project.id} className={index === activeProject ? "is-active" : ""}>
                              {index === activeProject && (
                                <motion.i
                                  layoutId="project-slide-dot"
                                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                                />
                              )}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Editorial identity sidebar + direct actions */}
                <div className="work-summary-slot">
                  {prevProject && !reduceMotion && (
                    <motion.div
                      key={`prev-head-${prevProject.id}-${currentProject.id}`}
                      className="work-summary"
                      aria-hidden="true"
                      style={{ pointerEvents: "none" }}
                      initial={{ opacity: 1, x: 0 }}
                      animate={{ opacity: 0, x: slideDirection > 0 ? -32 : 32 }}
                      transition={{ duration: 0.16, ease: [0.4, 0, 1, 1] }}
                    >
                      <div className="project-index"><span>{prevProject.id} / {String(projects.length).padStart(2, "0")}</span><span className="project-badge-live"><i aria-hidden="true" />{prevProject.badge ?? "Independent concept"}</span></div>
                      <p className="project-content__kind">{prevProject.kind}</p>
                      <p className="project-content__title-ghost">{prevProject.name}</p>
                      <p className="work-summary__blurb">{prevProject.problem}</p>
                    </motion.div>
                  )}
                  <motion.div
                    className="work-summary"
                    key={currentProject.id}
                    custom={slideDirection}
                    variants={contentSlideVariants}
                    initial={prevProject ? "enter" : false}
                    animate="center"
                  >
                    <motion.div className="project-index" custom={slideDirection} variants={detailItemVariants}>
                      <span>{currentProject.id} / {String(projects.length).padStart(2, "0")}</span>
                      <span className="project-badge-live"><i aria-hidden="true" />{currentProject.badge ?? "Independent concept"}</span>
                    </motion.div>
                    <motion.p className="project-content__kind" custom={slideDirection} variants={detailItemVariants}>{currentProject.kind}</motion.p>
                    <motion.h2 id="work-title" custom={slideDirection} variants={detailItemVariants}>{currentProject.name}</motion.h2>
                    <motion.p className="work-summary__blurb" custom={slideDirection} variants={detailItemVariants}>{currentProject.problem}</motion.p>
                    <motion.div className="project-stack-pills" aria-label={currentProject.name + " stack"} custom={slideDirection} variants={detailItemVariants}>
                      {currentProject.stack.map((tech) => <span key={tech}>{tech}</span>)}
                    </motion.div>
                    <motion.div className="work-summary__actions" custom={slideDirection} variants={detailItemVariants}>
                      {currentProject.liveUrl && (
                        <a className="work-btn work-btn--primary" href={currentProject.liveUrl} target="_blank" rel="noreferrer">
                          Live site <FiArrowUpRight aria-hidden="true" />
                        </a>
                      )}
                      {currentProject.repositoryUrl && (
                        <a className="work-btn work-btn--ghost" href={currentProject.repositoryUrl} target="_blank" rel="noreferrer">
                          <FaGithub aria-hidden="true" /> Source
                        </a>
                      )}
                      <button type="button" className="work-btn work-btn--subtle" onClick={() => setModalOpen(true)}>
                        Options
                      </button>
                    </motion.div>
                  </motion.div>
                </div>
              </div>

              {projects.length > 1 && (
                <div className="project-slide-progress" aria-hidden="true">
                  <motion.span
                    className="project-slide-progress__step"
                    initial={false}
                    animate={{ width: `${((activeProject + 1) / projects.length) * 100}%` }}
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 30 }}
                  />
                  {autoplayActive && <i key={`auto-${activeProject}-${slideTick}`} className="project-slide-progress__auto" />}
                </div>
              )}

              {/* Bottom 2-column Bento breakdown (zero duplicate text with sidebar brief) */}
              <div
                id="project-panel"
                role={projects.length > 1 ? "tabpanel" : undefined}
                aria-labelledby={projects.length > 1 ? `project-tab-${activeProject}` : undefined}
                className="project-content-slot"
              >
                {prevProject && !reduceMotion && (
                  <motion.div
                    key={`prev-bento-${prevProject.id}-${currentProject.id}`}
                    className="work-bento"
                    aria-hidden="true"
                    style={{ pointerEvents: "none" }}
                    initial={{ opacity: 1, x: 0 }}
                    animate={{ opacity: 0, x: slideDirection > 0 ? -30 : 30 }}
                    transition={{ duration: 0.16, ease: [0.4, 0, 1, 1] }}
                  >
                    <article className="work-bento__card"><span>01 · Engineering</span><p>{prevProject.contribution}</p></article>
                    <article className="work-bento__card work-bento__card--wide">
                      <span>02 · Key outcomes</span>
                      <ul className="case-study__outcomes">{prevProject.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                    </article>
                  </motion.div>
                )}
                <motion.div
                  className="work-bento"
                  key={`bento-${currentProject.id}`}
                  custom={slideDirection}
                  variants={contentSlideVariants}
                  initial={prevProject ? "enter" : false}
                  animate="center"
                >
                  <motion.article className="work-bento__card" custom={slideDirection} variants={detailItemVariants}>
                    <span>01 · Engineering</span>
                    <p>{currentProject.contribution}</p>
                  </motion.article>
                  <motion.article className="work-bento__card work-bento__card--wide" custom={slideDirection} variants={detailItemVariants}>
                    <span>02 · Key outcomes</span>
                    <ul className="case-study__outcomes" aria-label={currentProject.name + " outcomes"}>
                      {currentProject.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                    </ul>
                  </motion.article>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
        <ProjectActionModal project={currentProject} open={modalOpen} onClose={() => setModalOpen(false)} />
        <section className="portfolio-case" aria-labelledby="portfolio-case-title">
          <div className="portfolio-case__intro"><p className="eyebrow">Behind this site</p><h3 id="portfolio-case-title">The portfolio you’re viewing</h3><p>A responsive React portfolio built to make projects, experience, and contact details easy to explore.</p><div className="portfolio-case__links"><a className="line-link" href={`${siteUrl}/`} target="_blank" rel="noreferrer">View live portfolio <FiArrowDownRight aria-hidden="true" /></a><a className="line-link" href={portfolioRepository} target="_blank" rel="noreferrer">View source repository <FiArrowDownRight aria-hidden="true" /></a></div></div>
          <dl className="portfolio-case__details"><div><dt>Challenge</dt><dd>Present multiple projects clearly while keeping the site usable on desktop and mobile.</dd></div><div><dt>Approach</dt><dd>Combined React components, responsive layouts, keyboard-accessible project tabs, and an optional motion control.</dd></div><div><dt>Stack</dt><dd>React · JavaScript · CSS · Framer Motion · Vite</dd></div></dl>
        </section>
      </section>

      <section id="builds" className="build-record section" aria-labelledby="build-record-title">
        <div className="section-depth-layer" aria-hidden="true">
          <span className="section-depth-orb section-depth-orb--builds" />
          <span className="section-depth-watermark section-depth-watermark--builds">BUILDS</span>
        </div>
        <Reveal><p className="eyebrow eyebrow--dark">03 / Documented builds</p></Reveal>
        <div className="build-record__heading"><Reveal><h2 id="build-record-title">WORK WITH<br /><em>TRACEABLE CONTEXT.</em></h2></Reveal><Reveal delay={.1}><p>These projects are documented in Aryan’s résumé. Public repositories are not currently available, so the descriptions stay specific about the work without inventing links or outcomes.</p></Reveal></div>
        <div className="build-record__grid">
          {documentedBuilds.map((build, index) => <Reveal key={build.name} delay={index * .08}><article><span className="build-record__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{build.kind}</p><h3>{build.name}</h3><ul className="build-record__stack">{build.stack.map((item) => <li key={item}>{item}</li>)}</ul><ul>{build.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></article></Reveal>)}
        </div>
        <Reveal delay={.2}><div className="build-record__actions"><a className="line-link" href="/Resume.pdf" download>Download résumé <FiDownload /></a><a className="line-link" href={githubProfile} target="_blank" rel="noreferrer">View GitHub profile <FiArrowDownRight /></a></div></Reveal>
      </section>

      <section id="experience" className="experience section" aria-labelledby="experience-title">
        <div className="section-depth-layer" aria-hidden="true">
          <span className="section-depth-orb section-depth-orb--exp" />
          <span className="section-depth-watermark section-depth-watermark--exp">CRAFT</span>
        </div>
        <Reveal><p className="eyebrow">04 / Experience & craft</p></Reveal>
        <div className="experience-heading"><Reveal><h2 id="experience-title">CLEAR BY<br /><em>DESIGN.</em></h2></Reveal><Reveal delay={.12}><p>From structure to interaction, I pay attention to the small choices that make a site easier to navigate and more dependable across screen sizes.</p></Reveal></div>
        <div className="craft-grid">
          <Reveal delay={0}><article><small>01</small><h3>Interfaces</h3><p>Responsive, expressive web experiences made with ReactJs, HTML, CSS, and Bootstrap.</p></article></Reveal>
          <Reveal delay={.1}><article><small>02</small><h3>Data &amp; CRM</h3><p>Hands-on Salesforce CRM automation, SQL, Python pipelines, and ML experimentation.</p></article></Reveal>
          <Reveal delay={.2}><article><small>03</small><h3>Experience</h3><p><strong>{experience.role} · {experience.company}</strong><br />{experience.period}</p></article></Reveal>
        </div>
        <div className="experience-detail">
          <div><p className="eyebrow">{experience.company} · {experience.location}</p><h3>{experience.role}</h3><p>{experience.period}</p></div>
          <ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </div>
        <div className="education-band" aria-labelledby="education-heading">
          <p id="education-heading" className="eyebrow">Education</p>
          <div className="education-grid">
            {education.map((item) => (
              <article key={item.school} className="education-card">
                <span className="education-card__period">{item.period}</span>
                <h4>{item.school}</h4>
                <p className="education-card__degree">{item.degree}</p>
                <div className="education-card__meta">
                  <strong>{item.score}</strong>
                  <span>{item.location}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="credential-row" aria-label="Achievements and certifications">
          {credentialDetails.map((cred) => (
            <span key={cred.title}>{cred.title} · {cred.issuer} ({cred.period})</span>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section" aria-labelledby="contact-title">
        <div className="contact-depth-layer" aria-hidden="true">
          <span className="contact-depth-grid" />
          {showSculpture && !reduceMotion && <SceneErrorBoundary><Suspense fallback={null}><ContactDepthCanvas /></Suspense></SceneErrorBoundary>}
        </div>
        <Reveal><p className="eyebrow">05 / Contact</p></Reveal>
        <div className="contact-grid">
          <Reveal><h2 id="contact-title">LET’S TALK<br />ABOUT THE<br /><em>WORK.</em></h2></Reveal>
          <Reveal className="contact-copy" delay={.13}>
            <p>For frontend roles, collaboration or a project conversation, reach Aryan directly via email, phone, LinkedIn, or the quick message form below.</p>
            <div className="contact-actions">
              <a className="contact-link" href={`mailto:${contactEmail}`}><FiMail /> {contactEmail}</a>
              <button type="button" className={`copy-email-btn${copiedEmail ? " is-copied" : ""}`} onClick={copyEmail} aria-live="polite" aria-label={copiedEmail ? "Email copied to clipboard" : "Copy email address"}>{copiedEmail ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}<span>{copiedEmail ? "Copied" : "Copy email"}</span></button>
              <a className="contact-link contact-link--secondary" href={contactPhoneHref}><FiPhone aria-hidden="true" /> {contactPhone}</a>
              <a className="contact-link contact-link--secondary" href={linkedInProfile} target="_blank" rel="noreferrer">Connect on LinkedIn <FiArrowDownRight /></a>
            </div>
            <ContactForm recipientEmail={contactEmail} />
            <div><a href={githubProfile} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><a href={linkedInProfile} target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn</a></div>
          </Reveal>
        </div>
        <footer><span>© {new Date().getFullYear()} Aryan Raj</span><div className="footer-meta"><LiveClock /><a href={portfolioRepository} target="_blank" rel="noreferrer">Portfolio source</a><a className="back-to-top" href="#top" aria-label="Back to top"><FiArrowUp aria-hidden="true" /> Top</a></div></footer>
      </section>
      </div>
      <PortfolioChatbot email={contactEmail} />
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            className="site-toast"
            role="status"
            aria-live="polite"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? {} : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          >
            <FiCheck aria-hidden="true" />
            <span>Email copied — {contactEmail}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
