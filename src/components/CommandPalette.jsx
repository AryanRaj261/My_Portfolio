import { useCallback, useEffect, useRef, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

const destinations = [
  { label: "About and skills", href: "#about", keywords: "react javascript responsive ui python sql skills approach" },
  { label: "Selected work", href: "#work", keywords: "projects portfolio case studies foodie ink gamily hungry tiger" },
  { label: "Experience", href: "#experience", keywords: "highradius marketing salesforce credentials" },
  { label: "Contact", href: "#contact", keywords: "email linkedin github" },
  { label: "Download résumé", href: "/Resume.pdf", keywords: "resume cv pdf", download: true },
];

export function CommandPalette({ onOpen }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const openerRef = useRef(null);
  const onOpenRef = useRef(onOpen);
  const [query, setQuery] = useState("");

  useEffect(() => {
    onOpenRef.current = onOpen;
  }, [onOpen]);

  const open = useCallback(() => {
    if (dialogRef.current?.open) return;
    openerRef.current = document.activeElement;
    onOpenRef.current?.();
    setQuery("");
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useEffect(() => {
    const keydown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [open]);

  const normalizedQuery = query.trim().toLowerCase();
  const matches = destinations.filter(({ label, keywords }) => `${label} ${keywords}`.toLowerCase().includes(normalizedQuery));

  return (
    <>
      <button className="portfolio-nav__command" type="button" onClick={open} aria-label="Search portfolio">
        <FiSearch aria-hidden="true" />
        <span>Search</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="command-dialog"
        aria-labelledby="command-title"
        onClose={() => openerRef.current?.focus({ preventScroll: true })}
        onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current.close(); }}
      >
        <div className="command-dialog__header">
          <h2 id="command-title">Explore the portfolio</h2>
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close search">
            <FiX aria-hidden="true" />
          </button>
        </div>
        <label className="command-dialog__search">
          <FiSearch aria-hidden="true" />
          <span className="sr-only">Search portfolio sections</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search work, skills, experience…"
            autoComplete="off"
          />
        </label>
        <nav className="command-dialog__results" aria-label="Search results" data-lenis-prevent>
          {matches.map((item) => (
            <a
              key={item.href}
              href={item.href}
              download={item.download || undefined}
              onClick={() => dialogRef.current?.close()}
            >
              {item.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          {matches.length === 0 && <p role="status">No matching sections found.</p>}
        </nav>
        <p className="command-dialog__hint">Press Esc to close</p>
      </dialog>
    </>
  );
}
