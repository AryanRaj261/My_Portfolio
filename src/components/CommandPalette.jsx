import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCompass, FiCopy, FiDownload, FiGlobe, FiSearch, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { copyToClipboard } from "../lib/clipboard";
import { contactEmail, githubProfile, linkedInProfile, projects } from "../data/portfolio";

const baseItems = [
  { group: "Navigate", label: "About and skills", href: "#about", keywords: "reactjs salesforce java sql python html css bootstrap skills approach", icon: FiCompass },
  { group: "Navigate", label: "Selected work", href: "#work", keywords: "projects portfolio foodie cardioassist full stack nextjs fastapi xgboost", icon: FiCompass },
  { group: "Navigate", label: "Documented builds", href: "#builds", keywords: "spotify heart disease responsive website resume builds", icon: FiCompass },
  { group: "Navigate", label: "Experience", href: "#experience", keywords: "highradius crm intern salesforce education kiit btech cgpa credentials oracle forage smart internz", icon: FiCompass },
  { group: "Navigate", label: "Contact", href: "#contact", keywords: "email phone call number linkedin github hire role", icon: FiCompass },
];

export function CommandPalette({ onOpen }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const openerRef = useRef(null);
  const onOpenRef = useRef(onOpen);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(0);

  const items = useMemo(() => {
    const projectItems = projects.flatMap((project) => [
      project.liveUrl
        ? {
          group: "Projects",
          label: `${project.name} — Live website`,
          href: project.liveUrl,
          external: true,
          keywords: `${project.name} ${project.kind} ${project.stack.join(" ")} live demo vercel`,
          icon: FiGlobe,
        }
        : null,
      project.repositoryUrl
        ? {
          group: "Projects",
          label: `${project.name} — GitHub source`,
          href: project.repositoryUrl,
          external: true,
          keywords: `${project.name} ${project.stack.join(" ")} github repo code source`,
          icon: FaGithub,
        }
        : null,
    ].filter(Boolean));

    const quickActions = [
      { group: "Connect & Resources", label: "Copy email address", action: "copy-email", keywords: `${contactEmail} mail copy contact`, icon: FiCopy },
      { group: "Connect & Resources", label: "Download résumé", href: "/Resume.pdf", download: true, keywords: "resume cv pdf", icon: FiDownload },
      { group: "Connect & Resources", label: "GitHub profile", href: githubProfile, external: true, keywords: "github code profile repos", icon: FaGithub },
      { group: "Connect & Resources", label: "LinkedIn profile", href: linkedInProfile, external: true, keywords: "linkedin connect profile network", icon: FaLinkedinIn },
    ];

    return [...baseItems, ...projectItems, ...quickActions];
  }, []);

  useEffect(() => {
    onOpenRef.current = onOpen;
  }, [onOpen]);

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  const open = useCallback(() => {
    if (dialogRef.current?.open) return;
    openerRef.current = document.activeElement;
    onOpenRef.current?.();
    setQuery("");
    setActiveIndex(0);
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
  const matches = useMemo(
    () => items.filter(({ label, keywords }) => `${label} ${keywords}`.toLowerCase().includes(normalizedQuery)),
    [items, normalizedQuery],
  );

  const groupedMatches = useMemo(() => {
    const groups = [];
    let runningIndex = 0;
    for (const item of matches) {
      let group = groups.find((entry) => entry.name === item.group);
      if (!group) {
        group = { name: item.group, items: [] };
        groups.push(group);
      }
      group.items.push({ ...item, flatIndex: runningIndex });
      runningIndex += 1;
    }
    return groups;
  }, [matches]);

  const clampedActive = matches.length ? Math.min(activeIndex, matches.length - 1) : 0;

  const triggerCopy = async () => {
    await copyToClipboard(contactEmail);
    setCopied(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      dialogRef.current?.close();
    }, 900);
  };

  const handleInputKeyDown = (event) => {
    if (!matches.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (event.key === "Enter") {
      const selected = matches[clampedActive];
      if (!selected) return;
      event.preventDefault();
      if (selected.action === "copy-email") {
        triggerCopy();
        return;
      }
      dialogRef.current?.close();
      if (selected.external) {
        window.open(selected.href, "_blank", "noopener,noreferrer");
      } else if (selected.download) {
        const link = document.createElement("a");
        link.href = selected.href;
        link.download = "";
        link.click();
      } else {
        window.location.hash = selected.href;
      }
    }
  };

  return (
    <>
      <button className="portfolio-nav__command" type="button" onClick={open} aria-label="Search portfolio">
        <FiSearch aria-hidden="true" />
        <span>Search</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="command-dialog command-dialog--upgraded"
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
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search projects, stack, experience, or actions…"
            autoComplete="off"
          />
        </label>
        <nav className="command-dialog__results" aria-label="Search results" data-lenis-prevent>
          {groupedMatches.map((group) => (
            <div key={group.name} className="command-dialog__group">
              <p className="command-dialog__group-label">{group.name}</p>
              {group.items.map((item) => {
                const Icon = item.action === "copy-email" && copied ? FiCheck : item.icon;
                const isSelected = item.flatIndex === clampedActive;
                if (item.action === "copy-email") {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={`command-dialog__item${isSelected ? " is-selected" : ""}`}
                      onMouseEnter={() => setActiveIndex(item.flatIndex)}
                      onClick={triggerCopy}
                    >
                      <span className="command-dialog__item-main">
                        <Icon aria-hidden="true" />
                        <span>{copied ? "Email copied!" : item.label}</span>
                      </span>
                      <span className="command-dialog__meta" aria-hidden="true">{copied ? "✓" : contactEmail}</span>
                    </button>
                  );
                }
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    download={item.download || undefined}
                    className={`command-dialog__item${isSelected ? " is-selected" : ""}`}
                    onMouseEnter={() => setActiveIndex(item.flatIndex)}
                    onClick={() => dialogRef.current?.close()}
                  >
                    <span className="command-dialog__item-main">
                      <Icon aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <span aria-hidden="true">{item.external ? <FiArrowUpRight /> : "↗"}</span>
                  </a>
                );
              })}
            </div>
          ))}
          {matches.length === 0 && <p className="command-dialog__empty" role="status">No matching sections or actions found.</p>}
        </nav>
        <p className="command-dialog__hint">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd>Esc</kbd> Close</span>
        </p>
      </dialog>
    </>
  );
}
