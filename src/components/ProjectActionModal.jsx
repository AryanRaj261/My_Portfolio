import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiGlobe, FiX } from "react-icons/fi";

export function ProjectActionModal({ project, open, onClose }) {
  const reduceMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    openerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && project && (
        <motion.div
          className="project-modal__backdrop"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? {} : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-lenis-prevent
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={reduceMotion ? {} : { opacity: 0, y: 14, scale: 0.96 }}
            style={{ transformPerspective: 900 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="project-modal__close"
              onClick={onClose}
              aria-label="Close project options"
            >
              <FiX aria-hidden="true" />
            </button>

            <p className="eyebrow">{project.badge ?? "Featured project"}</p>
            <h3 id="project-modal-title">Open {project.name}</h3>
            <p className="project-modal__subtitle">{project.kind}</p>

            {Array.isArray(project.stack) && project.stack.length > 0 && (
              <div className="project-modal__stack" aria-label={`${project.name} stack`}>
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            )}

            {Array.isArray(project.outcomes) && project.outcomes.length > 0 && (
              <ul className="project-modal__highlights" aria-label={`${project.name} highlights`}>
                {project.outcomes.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <div className="project-modal__options">
              {project.repositoryUrl ? (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal__option"
                  onClick={onClose}
                >
                  <span className="project-modal__icon" aria-hidden="true">
                    <FaGithub />
                  </span>
                  <span className="project-modal__copy">
                    <strong>GitHub Repository</strong>
                    <small>Inspect the repository, architecture docs &amp; source code</small>
                  </span>
                  <FiArrowUpRight className="project-modal__arrow" aria-hidden="true" />
                </a>
              ) : (
                <div className="project-modal__option is-disabled" aria-disabled="true">
                  <span className="project-modal__icon" aria-hidden="true">
                    <FaGithub />
                  </span>
                  <span className="project-modal__copy">
                    <strong>GitHub Repository</strong>
                    <small>Repository link not configured yet</small>
                  </span>
                </div>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal__option project-modal__option--primary"
                  onClick={onClose}
                >
                  <span className="project-modal__icon" aria-hidden="true">
                    <FiGlobe />
                  </span>
                  <span className="project-modal__copy">
                    <strong>Full Working Website</strong>
                    <small>Launch the live deployed web application</small>
                  </span>
                  <FiArrowUpRight className="project-modal__arrow" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="project-modal__option is-disabled"
                  disabled
                  aria-disabled="true"
                >
                  <span className="project-modal__icon" aria-hidden="true">
                    <FiGlobe />
                  </span>
                  <span className="project-modal__copy">
                    <strong>Full Working Website</strong>
                    <small>Live deployment URL not added yet — coming soon</small>
                  </span>
                  <span className="project-modal__pill">Soon</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
