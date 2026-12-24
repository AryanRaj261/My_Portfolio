import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowDownRight, FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail, FiPause, FiPlay } from "react-icons/fi";
import portrait from "../assets/avatar.webp";
import { PortfolioChatbot } from "./PortfolioChatbot";
import { PortfolioNav } from "./PortfolioNav";
import { ProjectActionModal } from "./ProjectActionModal";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { ScrollRail } from "./ScrollRail";
import { LiveClock } from "./LiveClock";
import { copyToClipboard } from "../lib/clipboard";
import { contactEmail, credentials, documentedBuilds, githubProfile, linkedInProfile, portfolioRepository, projects, siteUrl } from "../data/portfolio";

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
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [motionPaused, setMotionPaused] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(0);
  const [showSculpture, setShowSculpture] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 801px)").matches);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const currentProject = projects[activeProject];
  const selectProject = (index) => setActiveProject((index + projects.length) % projects.length);
  const copyEmail = async () => {
    await copyToClipboard(contactEmail);
    setCopiedEmail(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);
  const handleProjectKeyDown = (event, index) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -index, End: projects.length - 1 - index };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const nextIndex = (index + keys[event.key] + projects.length) % projects.length;
    selectProject(nextIndex);
    document.getElementById(`project-tab-${nextIndex}`)?.focus();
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
        <div className="hero-portrait"><motion.img src={portrait} alt="Aryan Raj" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .9, delay: .3 }} /></div>
        {!reduceMotion && <button className="hero-motion-control" type="button" onClick={() => setMotionPaused((paused) => !paused)} aria-pressed={motionPaused} aria-label={motionPaused ? "Resume background motion" : "Pause background motion"}>{motionPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button>}
        <div className="hero-name" aria-hidden="true">ARYAN</div>
        <div className="hero-bottom"><span>Scroll to enter</span><span className="hero-bottom__line" /><span>01 — 05</span></div>
      </section>

      <div id="content">
      <section id="about" className="about section" aria-labelledby="about-title">
        <Reveal><p className="eyebrow eyebrow--dark">01 / Approach</p></Reveal>
        <div className="about-grid">
          <Reveal><h2 id="about-title">DESIGN WITH<br /><em>INTENTION.</em></h2></Reveal>
          <Reveal className="about-copy" delay={.1}><p>I build interfaces that are easy to understand and satisfying to use. The visual choices support the content instead of competing with it.</p><p>My current work centres on React, responsive layouts and the practical details that make a frontend feel finished.</p><a className="line-link" href="/Resume.pdf" download>Download résumé <FiDownload /></a></Reveal>
        </div>
        <Reveal className="skill-strip" delay={.18}>{["React", "JavaScript", "Responsive UI", "Python", "SQL"].map((skill) => <span key={skill}>{skill}</span>)}</Reveal>
      </section>

      <section id="work" className="work section" aria-labelledby="work-title">
        <Reveal className="section-heading"><p className="eyebrow">02 / Selected work</p><span>{projects.length > 1 ? "Featured projects · choose a project" : "Featured repository · click tile for options"}</span></Reveal>
        <Reveal className="project-stage-wrap">
          <div
            className="project-stage"
            role="button"
            tabIndex={0}
            aria-label={`Open ${currentProject.name} options`}
            onClick={(event) => {
              if (event.target.closest("a, button")) return;
              setModalOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setModalOpen(true);
              }
            }}
          >
            <div className="project-stage-inner">
              <AnimatePresence mode="wait">
                <motion.div className="project-image" key={currentProject.id} initial={reduceMotion ? false : { opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={reduceMotion ? {} : { opacity: 0, scale: 0.99 }} transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="project-image__frame">
                    <img src={currentProject.image} alt={currentProject.name + " project preview"} decoding="async" />
                    <span className="project-image__wash" />
                    <span className="project-image__label">Selected work / {currentProject.id}</span>
                    <span className="project-image__hint" aria-hidden="true">Explore options <FiArrowUpRight /></span>
                  </div>
                </motion.div>
              </AnimatePresence>
              <AnimatePresence mode="wait">
              <motion.div id="project-panel" role={projects.length > 1 ? "tabpanel" : undefined} aria-labelledby={projects.length > 1 ? `project-tab-${activeProject}` : undefined} className="project-content" key={currentProject.id} initial={reduceMotion ? false : { opacity: 0, y: 20, rotateX: -4 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={reduceMotion ? {} : { opacity: 0, y: -14, rotateX: 3 }} style={{ transformPerspective: 900 }} transition={{ duration: .42, ease: [0.16, 1, .3, 1] }}>
                <div className="project-content__head">
                  <div className="project-index"><span>{currentProject.id} / {String(projects.length).padStart(2, "0")}</span><span className="project-badge-live"><i aria-hidden="true" />{currentProject.badge ?? "Independent concept"}</span></div>
                  <p className="project-content__kind">{currentProject.kind}</p>
                  <h2 id="work-title">{currentProject.name}</h2>
                  <div className="project-stack-pills" aria-label={currentProject.name + " stack"}>
                    {currentProject.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <button type="button" className="project-open-cta" onClick={() => setModalOpen(true)}>
                    Open project options <FiArrowUpRight aria-hidden="true" />
                  </button>
                </div>
                <div className="project-content__meta">
                  <dl className="case-study">
                    <div><dt>Brief</dt><dd>{currentProject.problem}</dd></div>
                    <div><dt>Contribution</dt><dd>{currentProject.contribution}</dd></div>
                  </dl>
                  <ul className="case-study__outcomes" aria-label={currentProject.name + " outcomes"}>
                    {currentProject.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                  </ul>
                </div>
              </motion.div>
              </AnimatePresence>
              {projects.length > 1 && <div className="project-arrows"><motion.button whileTap={reduceMotion ? undefined : { scale: 0.92 }} onClick={() => selectProject(activeProject - 1)} aria-label="Previous project">←</motion.button><motion.button whileTap={reduceMotion ? undefined : { scale: 0.92 }} onClick={() => selectProject(activeProject + 1)} aria-label="Next project">→</motion.button></div>}
            </div>
          </div>
        </Reveal>
        <ProjectActionModal project={currentProject} open={modalOpen} onClose={() => setModalOpen(false)} />
        {projects.length > 1 && (
        <div className="project-tabs project-tabs--plates" role="tablist" aria-label="Selected projects" aria-orientation="horizontal">
          {projects.map((project, index) => (
            <button key={project.id} id={`project-tab-${index}`} role="tab" aria-controls="project-panel" aria-selected={index === activeProject} tabIndex={index === activeProject ? 0 : -1} onKeyDown={(event) => handleProjectKeyDown(event, index)} onClick={() => selectProject(index)} className={index === activeProject ? "active" : ""}>
              <span className="project-tabs__plate" aria-hidden="true">{project.id}</span>
              <span className="project-tabs__copy"><small>{project.id} / {String(projects.length).padStart(2, "0")} · {project.repositoryUrl ? "Open source" : "Concept"}</small>{project.name}</span>
              <span className="project-tabs__arrow" aria-hidden="true">↗</span>
              {index === activeProject && <motion.span className="project-tabs__active" layoutId="active-project-plate" transition={{ type: "spring", stiffness: 350, damping: 30 }} />}
            </button>
          ))}
        </div>
        )}
        <section className="portfolio-case" aria-labelledby="portfolio-case-title">
          <div className="portfolio-case__intro"><p className="eyebrow">Behind this site</p><h3 id="portfolio-case-title">The portfolio you’re viewing</h3><p>A responsive React portfolio built to make projects, experience, and contact details easy to explore.</p><div className="portfolio-case__links"><a className="line-link" href={`${siteUrl}/`} target="_blank" rel="noreferrer">View live portfolio <FiArrowDownRight aria-hidden="true" /></a><a className="line-link" href={portfolioRepository} target="_blank" rel="noreferrer">View source repository <FiArrowDownRight aria-hidden="true" /></a></div></div>
          <dl className="portfolio-case__details"><div><dt>Challenge</dt><dd>Present multiple projects clearly while keeping the site usable on desktop and mobile.</dd></div><div><dt>Approach</dt><dd>Combined React components, responsive layouts, keyboard-accessible project tabs, and an optional motion control.</dd></div><div><dt>Stack</dt><dd>React · JavaScript · CSS · Framer Motion · Vite</dd></div></dl>
        </section>
      </section>

      <section id="builds" className="build-record section" aria-labelledby="build-record-title">
        <Reveal><p className="eyebrow eyebrow--dark">03 / Documented builds</p></Reveal>
        <div className="build-record__heading"><Reveal><h2 id="build-record-title">WORK WITH<br /><em>TRACEABLE CONTEXT.</em></h2></Reveal><Reveal delay={.1}><p>These projects are documented in Aryan’s résumé. Public repositories are not currently available, so the descriptions stay specific about the work without inventing links or outcomes.</p></Reveal></div>
        <div className="build-record__grid">
          {documentedBuilds.map((build, index) => <Reveal key={build.name} delay={index * .08}><article><p>{build.kind}</p><h3>{build.name}</h3><ul className="build-record__stack">{build.stack.map((item) => <li key={item}>{item}</li>)}</ul><ul>{build.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></article></Reveal>)}
        </div>
        <Reveal delay={.2}><div className="build-record__actions"><a className="line-link" href="/Resume.pdf" download>Download résumé <FiDownload /></a><a className="line-link" href={githubProfile} target="_blank" rel="noreferrer">View GitHub profile <FiArrowDownRight /></a></div></Reveal>
      </section>

      <section id="experience" className="experience section" aria-labelledby="experience-title">
        <Reveal><p className="eyebrow">04 / Experience & craft</p></Reveal>
        <div className="experience-heading"><Reveal><h2 id="experience-title">CLEAR BY<br /><em>DESIGN.</em></h2></Reveal><Reveal delay={.12}><p>From structure to interaction, I pay attention to the small choices that make a site easier to navigate and more dependable across screen sizes.</p></Reveal></div>
        <div className="craft-grid">
          <Reveal delay={0}><article><small>01</small><h3>Interfaces</h3><p>Responsive, expressive web experiences made with React and modern frontend tools.</p></article></Reveal>
          <Reveal delay={.1}><article><small>02</small><h3>Motion</h3><p>Purposeful interaction and animation that guide attention without getting in the way.</p></article></Reveal>
          <Reveal delay={.2}><article><small>03</small><h3>Experience</h3><p><strong>Marketing Intern · HighRadius</strong><br />October 2023 — February 2024</p></article></Reveal>
        </div>
        <div className="experience-detail"><div><p className="eyebrow">HighRadius · Bhubaneswar</p><h3>Marketing Intern</h3><p>October 2023 — February 2024</p></div><ul><li>Maintained client information and interactions in Salesforce CRM.</li><li>Worked with sales, marketing, and customer success teams on targeted outreach.</li><li>Used Salesforce lead tracking, reports, and dashboards to support CRM work.</li></ul></div>
        <div className="credential-row" aria-label="Selected credentials">{credentials.map((credential) => <span key={credential}>{credential}</span>)}</div>
      </section>

      <section id="contact" className="contact section" aria-labelledby="contact-title">
        <div className="contact-depth-layer" aria-hidden="true">
          <span className="contact-depth-grid" />
          {showSculpture && !reduceMotion && <SceneErrorBoundary><Suspense fallback={null}><ContactDepthCanvas /></Suspense></SceneErrorBoundary>}
        </div>
        <Reveal><p className="eyebrow">05 / Contact</p></Reveal>
        <div className="contact-grid"><Reveal><h2 id="contact-title">LET’S TALK<br />ABOUT THE<br /><em>WORK.</em></h2></Reveal><Reveal className="contact-copy" delay={.13}><p>For frontend roles, collaboration or a project conversation, email Aryan directly or connect on LinkedIn.</p><div className="contact-actions"><a className="contact-link" href={`mailto:${contactEmail}`}><FiMail /> {contactEmail}</a><button type="button" className={`copy-email-btn${copiedEmail ? " is-copied" : ""}`} onClick={copyEmail} aria-live="polite" aria-label={copiedEmail ? "Email copied to clipboard" : "Copy email address"}>{copiedEmail ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}<span>{copiedEmail ? "Copied" : "Copy email"}</span></button><a className="contact-link contact-link--secondary" href={linkedInProfile} target="_blank" rel="noreferrer">Connect on LinkedIn <FiArrowDownRight /></a></div><div><a href={githubProfile} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><a href={linkedInProfile} target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn</a></div></Reveal></div>
        <footer><span>© {new Date().getFullYear()} Aryan Raj</span><div className="footer-meta"><LiveClock /><a href={portfolioRepository} target="_blank" rel="noreferrer">Portfolio source</a><a className="back-to-top" href="#top" aria-label="Back to top"><FiArrowUp aria-hidden="true" /> Top</a></div></footer>
      </section>
      </div>
      <PortfolioChatbot email={contactEmail} />
    </main>
  );
}
