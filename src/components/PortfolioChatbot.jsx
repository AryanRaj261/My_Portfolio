import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiCheck, FiCopy, FiMinus, FiRotateCcw, FiSend, FiX } from "react-icons/fi";
import { RiSparkling2Fill } from "react-icons/ri";
import { useEffect, useRef, useState } from "react";
import { copyToClipboard } from "../lib/clipboard";
import {
  contactPhone,
  contactPhoneHref,
  credentials,
  documentedBuilds,
  education,
  experience,
  githubProfile,
  linkedInProfile,
  portfolioRepository,
  projects,
  technicalSkills,
} from "../data/portfolio";

const initialPrompts = [
  "What does Aryan build?",
  "What is the main stack?",
  "How can I get in touch?",
];

const aiEndpoint = import.meta.env.VITE_AI_CHAT_ENDPOINT;

function formatTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })
      .format(date)
      .toUpperCase();
  } catch {
    return "";
  }
}

function createWelcomeMessage() {
  return {
    id: "welcome",
    role: "bot",
    text: "Hi! I’m Aryan’s AI portfolio assistant. Ask me about projects, skills, HighRadius experience, certifications, résumé, or how to reach him.",
    time: formatTime(),
    followUps: initialPrompts,
  };
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesWord(text, token) {
  return new RegExp(`\\b${escapeRegExp(token)}\\b`, "i").test(text);
}

function localReplyFor(message, email) {
  const q = message.toLowerCase();

  // Specific project lookups using word boundaries to avoid false positives (e.g. "think" -> "ink").
  const matchedProject = projects.find((p) => {
    const firstWord = p.name.toLowerCase().split(" ")[0];
    return matchesWord(q, firstWord) || q.includes(p.name.toLowerCase());
  });
  if (matchedProject) {
    const highlight = matchedProject.outcomes?.[0] ? ` Highlight: ${matchedProject.outcomes[0]}` : "";
    return {
      text: `${matchedProject.name} (${matchedProject.kind}): ${matchedProject.problem} Stack: ${matchedProject.stack.join(", ")}.${highlight}`,
      action: matchedProject.liveUrl
        ? { label: "Live website", href: matchedProject.liveUrl, external: true }
        : { label: "View in selected work", href: "#work" },
      secondaryAction: matchedProject.repositoryUrl ? { label: "Source code", href: matchedProject.repositoryUrl, external: true } : undefined,
      followUps: ["What is the main stack?", "What is his experience?", "How can I get in touch?"],
    };
  }

  // Specific documented build lookups using word boundaries.
  const matchedBuild = documentedBuilds.find((b) => {
    const firstWord = b.name.toLowerCase().split(" ")[0];
    return matchesWord(q, firstWord) || q.includes(b.name.toLowerCase());
  });
  if (matchedBuild) {
    return {
      text: `${matchedBuild.name} — ${matchedBuild.kind}. Built with ${matchedBuild.stack.join(", ")}. ${matchedBuild.details[0]}`,
      action: { label: "See documented builds", href: "#builds" },
      followUps: ["What certifications does Aryan have?", "Download résumé", "What is the main stack?"],
    };
  }

  if (/(hello|hi|hey|good morning|good evening|good afternoon|yo)\b/.test(q)) {
    return {
      text: "Hey there! I can walk you through Aryan’s frontend work, projects, HighRadius experience, skills, or contact details. What would you like to explore?",
      followUps: initialPrompts,
    };
  }

  if (/(build|frontend|interface|what does aryan do|about)/.test(q)) {
    return {
      text: "Aryan builds frontend UI work with clear information hierarchy, responsive layouts and purposeful motion—primarily in React, JavaScript, and modern CSS with 3D depth enhancements.",
      action: { label: "See approach", href: "#about" },
      followUps: ["Tell me about CardioAssist", "What is the main stack?", "How can I get in touch?"],
    };
  }

  if (/(contact|email|phone|call|number|linkedin|hire|reach|touch|available|role|job)/.test(q)) {
    return {
      text: `You can email Aryan directly at ${email}, call ${contactPhone}, or connect on LinkedIn. He’s open to frontend developer roles, collaborations, and project conversations.`,
      action: { label: "Email Aryan", href: `mailto:${email}` },
      secondaryAction: { label: `Call ${contactPhone}`, href: contactPhoneHref },
      followUps: ["Download résumé", "View GitHub", "What is his education?"],
    };
  }

  if (/(github|source|repo|code|portfolio site|this site)/.test(q)) {
    return {
      text: "This portfolio is open source on GitHub—built with React 19, Vite, Framer Motion, GSAP ScrollTrigger, Lenis, and Three.js.",
      action: { label: "View source repository", href: portfolioRepository, external: true },
      secondaryAction: { label: "GitHub profile", href: githubProfile, external: true },
      followUps: ["What projects are featured?", "What is the main stack?", "How can I get in touch?"],
    };
  }

  if (/(project|work|case study|portfolio|foodie|cardioassist|spotify|heart|food)/.test(q)) {
    return {
      text: `Featured ${projects.length > 1 ? "repositories" : "repository"}: ${projects.map((p) => p.name).join(", ")}. Documented builds include ${documentedBuilds.map((b) => b.name).join(", ")}.`,
      action: { label: "See selected work", href: "#work" },
      secondaryAction: { label: "Documented builds", href: "#builds" },
      followUps: ["Tell me about Foodie", "Tell me about CardioAssist", "What is the main stack?"],
    };
  }

  if (/(stack|skill|react|javascript|java|technology|tech|python|sql|bootstrap|html|css|3d|three|gsap)/.test(q)) {
    return {
      text: `Technical skills from Aryan’s résumé: ${technicalSkills.join(", ")}. Paired with Framer Motion, GSAP ScrollTrigger, and Three.js 3D effects in this portfolio.`,
      action: { label: "See approach", href: "#about" },
      followUps: ["What projects are featured?", "What certifications does Aryan have?", "What is his experience?"],
    };
  }

  if (/(experience|highradius|intern|salesforce|work history|crm)/.test(q)) {
    return {
      text: `Aryan worked as a ${experience.role} at ${experience.company} (${experience.location}) from ${experience.period} — managing over 70% of client contact activities in Salesforce CRM and contributing to a 75%+ boost in customer engagement.`,
      action: { label: "See experience", href: "#experience" },
      followUps: ["What is his education?", "What certifications does Aryan have?", "Download résumé"],
    };
  }

  if (/(education|degree|college|kiit|btech|cgpa|school|cbse)/.test(q)) {
    const primary = education[0];
    return {
      text: `${primary.degree} (${primary.score}) from ${primary.school}, ${primary.location} (${primary.period}). Also completed CBSE Science (PCM) at Gyan Bharti Residential Complex (71.6%, 2020) and CBSE at DAV Public School, Manpur Gaya (82.2%, 2018).`,
      action: { label: "See education", href: "#experience" },
      followUps: ["What certifications does Aryan have?", "What is his experience?", "Download résumé"],
    };
  }

  if (/(cert|credential|oracle|forage|cisco|award|qualification|simulation)/.test(q)) {
    return {
      text: `Achievements & certifications: ${credentials.join(" · ")}.`,
      action: { label: "See credentials", href: "#experience" },
      followUps: ["What is his education?", "Download résumé", "How can I get in touch?"],
    };
  }

  if (/(resume|résumé|cv|pdf|download)/.test(q)) {
    return {
      text: "The résumé PDF is linked in the hero, the approach section, and under documented builds—or grab it straight from here.",
      action: { label: "Download résumé", href: "/Resume.pdf", download: true },
      followUps: ["What is his experience?", "What projects are featured?", "How can I get in touch?"],
    };
  }

  if (/(where|location|india|timezone|time|ist)/.test(q)) {
    return {
      text: "Aryan is based in India (IST / UTC+5:30) and is open to frontend opportunities and remote collaboration.",
      action: { label: "Go to contact", href: "#contact" },
      followUps: ["How can I get in touch?", "What does Aryan build?", "Download résumé"],
    };
  }

  return {
    text: "I can answer questions about Aryan’s selected concepts, documented builds, tech stack, HighRadius internship, certifications, résumé, or contact details. Try one of the prompts below!",
    followUps: ["What projects are featured?", "What is his experience?", "What certifications does Aryan have?"],
  };
}

async function fetchReply(message, history, email) {
  if (!aiEndpoint) return localReplyFor(message, email);
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(aiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: history.slice(-8).map(({ role, text }) => ({ role, text })),
      }),
      signal: controller.signal,
    });
    if (!response.ok) return localReplyFor(message, email);
    const data = await response.json();
    if (typeof data?.reply !== "string" || !data.reply.trim()) {
      return localReplyFor(message, email);
    }
    return {
      text: data.reply.trim(),
      action: data.action,
      followUps: Array.isArray(data.followUps) ? data.followUps.slice(0, 3) : initialPrompts,
      source: "live",
    };
  } catch {
    return localReplyFor(message, email);
  } finally {
    window.clearTimeout(timeout);
  }
}

export function PortfolioChatbot({ email }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(() => [createWelcomeMessage()]);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);
  const launcherRef = useRef(null);
  const responseTimers = useRef(new Set());
  const copyTimerRef = useRef(0);
  const messageSequence = useRef(0);

  const lastBot = [...messages].reverse().find((m) => m.role === "bot");
  const activePrompts = lastBot?.followUps?.length ? lastBot.followUps : initialPrompts;

  useEffect(() => {
    const timers = responseTimers.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open || minimized) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setMinimized(false);
      window.setTimeout(() => launcherRef.current?.focus(), 0);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [minimized, open]);

  useEffect(() => {
    if (!messagesRef.current) return;
    messagesRef.current.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, isTyping, reduceMotion]);

  const sendMessage = (value) => {
    const cleanMessage = value.trim();
    if (!cleanMessage) return;
    messageSequence.current += 1;
    const id = `message-${messageSequence.current}`;
    const userMessage = { id, role: "user", text: cleanMessage, time: formatTime() };
    const nextHistory = [...messages, userMessage];

    setMessages(nextHistory);
    setInput("");
    setIsTyping(true);

    const delay = reduceMotion ? 40 : 320;
    const timer = window.setTimeout(async () => {
      responseTimers.current.delete(timer);
      const answer = await fetchReply(cleanMessage, nextHistory, email);
      setMessages((current) => [
        ...current,
        { id: `${id}-reply`, role: "bot", ...answer, time: formatTime() },
      ]);
      setIsTyping(false);
    }, delay);
    responseTimers.current.add(timer);
  };

  const resetChat = () => {
    responseTimers.current.forEach((timer) => window.clearTimeout(timer));
    responseTimers.current.clear();
    setIsTyping(false);
    setMessages([createWelcomeMessage()]);
    setInput("");
    inputRef.current?.focus();
  };

  const copyReply = async (id, text) => {
    await copyToClipboard(text);
    setCopiedId(id);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(
      () => setCopiedId((prev) => (prev === id ? null : prev)),
      1800,
    );
  };

  const openGuide = () => {
    setHasOpened(true);
    setOpen(true);
    setMinimized(false);
  };

  const closeGuide = () => {
    setOpen(false);
    setMinimized(false);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  };

  const minimizeGuide = () => {
    setMinimized(true);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  };

  return (
    <aside className="portfolio-chat" aria-label="Portfolio guide">
      <AnimatePresence>
        {open && !minimized && (
          <motion.section
            className="portfolio-chat__panel"
            role="region"
            id="portfolio-chat-panel"
            aria-labelledby="portfolio-chat-title"
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={reduceMotion ? {} : { opacity: 0, y: 12, scale: 0.96 }}
            style={{ transformPerspective: 900, transformOrigin: "bottom right" }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            <header className="portfolio-chat__header">
              <div className="portfolio-chat__identity">
                <span className="portfolio-chat__avatar" aria-hidden="true">
                  <RiSparkling2Fill />
                </span>
                <div>
                  <p>
                    <span className="portfolio-chat__status" aria-hidden="true" />
                    AI Assistant · {aiEndpoint ? "Live" : "Instant"}
                  </p>
                  <h2 id="portfolio-chat-title">A quick way to explore.</h2>
                </div>
              </div>
              <div className="portfolio-chat__controls">
                <button type="button" onClick={resetChat} aria-label="Reset conversation" title="Reset conversation">
                  <FiRotateCcw />
                </button>
                <button type="button" onClick={minimizeGuide} aria-label="Minimize portfolio guide" title="Minimize">
                  <FiMinus />
                </button>
                <button type="button" onClick={closeGuide} aria-label="Close portfolio guide" title="Close">
                  <FiX />
                </button>
              </div>
            </header>

            <div className="portfolio-chat__messages" ref={messagesRef} aria-live="polite" data-lenis-prevent>
              {messages.map((message) => (
                <motion.div
                  className={`portfolio-chat__message portfolio-chat__message--${message.role}`}
                  key={message.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p>{message.text}</p>
                  {(message.action || message.secondaryAction) && (
                    <div className="portfolio-chat__actions">
                      {message.action && (
                        <a
                          href={message.action.href}
                          target={message.action.external ? "_blank" : undefined}
                          rel={message.action.external ? "noreferrer" : undefined}
                          download={message.action.download || undefined}
                          onClick={message.action.external || message.action.download ? undefined : closeGuide}
                        >
                          {message.action.label}
                        </a>
                      )}
                      {message.secondaryAction && (
                        <a
                          href={message.secondaryAction.href}
                          target={message.secondaryAction.external ? "_blank" : undefined}
                          rel={message.secondaryAction.external ? "noreferrer" : undefined}
                          onClick={message.secondaryAction.external ? undefined : closeGuide}
                        >
                          {message.secondaryAction.label}
                        </a>
                      )}
                    </div>
                  )}
                  <div className="portfolio-chat__meta">
                    {message.time && <time>{message.time}</time>}
                    {message.role === "bot" && (
                      <button
                        type="button"
                        className="portfolio-chat__copy"
                        onClick={() => copyReply(message.id, message.text)}
                        aria-label={copiedId === message.id ? "Reply copied" : "Copy reply"}
                      >
                        {copiedId === message.id ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                        <span>{copiedId === message.id ? "Copied" : "Copy"}</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="portfolio-chat__message portfolio-chat__message--bot portfolio-chat__typing" role="status" aria-label="Assistant is typing">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>

            <div className="portfolio-chat__prompts" aria-label="Suggested questions">
              {activePrompts.map((prompt) => (
                <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>

            <form
              className="portfolio-chat__form"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
            >
              <label className="sr-only" htmlFor="portfolio-chat-input">Ask about Aryan’s portfolio</label>
              <input
                ref={inputRef}
                id="portfolio-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask AI about projects, stack…"
                autoComplete="off"
              />
              <button type="submit" disabled={!input.trim()} aria-label="Send message">
                <FiSend aria-hidden="true" />
              </button>
            </form>
            <p className="portfolio-chat__note">
              {aiEndpoint
                ? "AI-powered assistant · Falls back locally if offline."
                : "Instant client-side AI assistant · No messages are stored."}
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        className={`portfolio-chat__launcher${open && !minimized ? " is-open" : ""}`}
        ref={launcherRef}
        type="button"
        onClick={openGuide}
        aria-expanded={open && !minimized}
        aria-controls={open && !minimized ? "portfolio-chat-panel" : undefined}
        aria-label={open && !minimized ? "Portfolio guide is open" : "Open portfolio guide"}
        whileHover={reduceMotion ? undefined : { y: -4, scale: 1.035 }}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      >
        <span className="portfolio-chat__launcher-orbit" aria-hidden="true" />
        <span className="portfolio-chat__launcher-glow" aria-hidden="true" />
        <span className="portfolio-chat__launcher-icon" aria-hidden="true">
          <RiSparkling2Fill />
        </span>
        <span className="portfolio-chat__launcher-text">
          {open && minimized ? "Resume AI chat" : "AI Assistant"}
        </span>
        {!hasOpened && <span className="portfolio-chat__badge" aria-hidden="true" />}
      </motion.button>
    </aside>
  );
}
