import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const railSections = [
  ["00", "Top", "top"],
  ["01", "About", "about"],
  ["02", "Work", "work"],
  ["03", "Builds", "builds"],
  ["04", "Experience", "experience"],
  ["05", "Contact", "contact"],
];

export function ScrollRail({ activeSection, scrollYProgress }) {
  const reduceMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(Math.min(1, Math.max(0, latest)) * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <aside className="scroll-rail" aria-label="Section progress">
      <div className="scroll-rail__track" aria-hidden="true">
        <motion.span
          className="scroll-rail__fill"
          style={{ scaleY: scrollYProgress }}
        />
      </div>
      <nav aria-label="Jump to section">
        {railSections.map(([index, label, id]) => {
          const isActive = activeSection === id || (activeSection === "top" && id === "top");
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`scroll-rail__item${isActive ? " is-active" : ""}`}
              aria-current={isActive ? "location" : undefined}
              aria-label={`Jump to ${label}`}
            >
              <span className="scroll-rail__label">{label}</span>
              <span className="scroll-rail__dot" aria-hidden="true">
                {isActive && !reduceMotion && (
                  <motion.span
                    className="scroll-rail__dot-ring"
                    layoutId="scroll-rail-ring"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
              </span>
              <span className="sr-only">{index} {label}</span>
            </a>
          );
        })}
      </nav>
      <span className="scroll-rail__percent" aria-hidden="true">
        {String(percent).padStart(2, "0")}%
      </span>
    </aside>
  );
}
