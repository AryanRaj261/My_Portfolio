import { useEffect } from "react";

// Enhancements are desktop-only; content and navigation work without them.
export function PortfolioMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)");
    let disposed = false;
    let cleanup;
    let generation = 0;

    const setup = async () => {
      cleanup?.();
      cleanup = undefined;
      const run = ++generation;
      if (!media.matches) return;

      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (disposed || run !== generation || !media.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true, duration: 0.95 });
      lenis.on("scroll", ScrollTrigger.update);

      const context = gsap.context(() => {
        // Multi-plane hero parallax on scroll
        gsap.to(".hero-atmosphere", {
          yPercent: 14,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-depth", {
          yPercent: 22,
          rotateZ: 18,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-portrait", {
          yPercent: -8,
          scale: 1.03,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        if (document.querySelector(".hero-sculpture")) {
          gsap.to(".hero-sculpture", {
            yPercent: -12,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
          });
        }
        gsap.to(".hero-copy", {
          yPercent: -8,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "85% top", scrub: true },
        });
        gsap.to(".hero-bottom", {
          opacity: 0,
          y: 12,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "35% top", scrub: true },
        });

        // Subtle horizontal parallax drift on skill strip
        const skillStrip = document.querySelector(".skill-strip");
        if (skillStrip) {
          gsap.fromTo(
            skillStrip.children,
            { y: 18, opacity: 0.5 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.06,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: skillStrip, start: "top 90%", once: true },
            },
          );
        }

        // Scroll-triggered 3D tilt-rise for grouped detail items & credentials
        document.querySelectorAll(".portfolio-case__details, .experience-detail ul").forEach((group) => {
          ScrollTrigger.create({
            trigger: group,
            start: "top 88%",
            once: true,
            onEnter: () => gsap.fromTo(
              group.children,
              { opacity: 0.55, y: 20, rotationX: -12, transformPerspective: 700 },
              {
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 0.68,
                stagger: 0.09,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            ),
          });
        });

        const credentialRow = document.querySelector(".credential-row");
        if (credentialRow) {
          ScrollTrigger.create({
            trigger: credentialRow,
            start: "top 90%",
            once: true,
            onEnter: () => gsap.fromTo(
              credentialRow.children,
              { opacity: 0.4, y: 14, scale: 0.96 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.55,
                stagger: 0.07,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
            ),
          });
        }

        // 3D depth rise on section showcase frames
        document.querySelectorAll(".project-stage, .portfolio-case, .experience-detail").forEach((surface) => {
          ScrollTrigger.create({
            trigger: surface,
            start: "top 88%",
            once: true,
            onEnter: () => gsap.fromTo(
              surface,
              { rotationX: 6, y: 28, scale: 0.985, transformPerspective: 1200 },
              {
                rotationX: 0,
                y: 0,
                scale: 1,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform",
              },
            ),
          });
        });

        // Subtle ambient scroll scrub on contact horizon grid
        const contactGrid = document.querySelector(".contact-depth-grid");
        if (contactGrid) {
          gsap.fromTo(
            contactGrid,
            { yPercent: 12, opacity: 0.5 },
            {
              yPercent: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: ".contact", start: "top bottom", end: "center center", scrub: true },
            },
          );
        }
      });

      const bindings = [];

      // Hero mouse-driven 3D parallax (respects motion pause toggle)
      const hero = document.querySelector(".hero");
      const heroDepth = document.querySelector(".hero-depth");
      const heroPortrait = document.querySelector(".hero-portrait");
      if (hero && (heroDepth || heroPortrait)) {
        const moveDepth = heroDepth ? gsap.quickTo(heroDepth, "x", { duration: 0.9, ease: "power2.out" }) : null;
        const moveDepthY = heroDepth ? gsap.quickTo(heroDepth, "y", { duration: 0.9, ease: "power2.out" }) : null;
        const movePortraitX = heroPortrait ? gsap.quickTo(heroPortrait, "x", { duration: 0.85, ease: "power2.out" }) : null;
        const movePortraitRotY = heroPortrait ? gsap.quickTo(heroPortrait, "rotationY", { duration: 0.85, ease: "power2.out" }) : null;

        const onHeroMove = (event) => {
          if (hero.getAttribute("data-motion-paused") === "true") return;
          const bounds = hero.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          moveDepth?.(x * -28);
          moveDepthY?.(y * -20);
          movePortraitX?.(x * 16);
          movePortraitRotY?.(x * 4);
        };
        const onHeroLeave = () => {
          moveDepth?.(0);
          moveDepthY?.(0);
          movePortraitX?.(0);
          movePortraitRotY?.(0);
        };

        hero.addEventListener("pointermove", onHeroMove, { passive: true });
        hero.addEventListener("pointerleave", onHeroLeave, { passive: true });
        bindings.push(() => {
          hero.removeEventListener("pointermove", onHeroMove);
          hero.removeEventListener("pointerleave", onHeroLeave);
          if (heroDepth) gsap.killTweensOf(heroDepth);
          if (heroPortrait) gsap.killTweensOf(heroPortrait);
        });
      }

      // Helper for 3D perspective tilt + cursor spotlight sheen
      const bindTilt = (selector, { maxTilt = 7, perspective = 1000, liftZ = 0, innerParallax = false } = {}) => {
        document.querySelectorAll(selector).forEach((element) => {
          const innerImage = innerParallax ? element.querySelector(".project-image img") : null;
          const move = (event) => {
            const bounds = element.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            element.style.setProperty("--spot-x", `${(x + 0.5) * 100}%`);
            element.style.setProperty("--spot-y", `${(y + 0.5) * 100}%`);
            element.style.setProperty("--glare-opacity", "1");
            gsap.to(element, {
              rotationY: x * maxTilt * 2,
              rotationX: -y * maxTilt * 2,
              z: liftZ,
              transformPerspective: perspective,
              transformOrigin: "center center",
              duration: 0.36,
              ease: "power2.out",
              overwrite: "auto",
            });
            if (innerImage) {
              gsap.to(innerImage, {
                x: x * -14,
                y: y * -10,
                scale: 1.055,
                duration: 0.45,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          };
          const leave = () => {
            element.style.setProperty("--glare-opacity", "0");
            gsap.to(element, {
              rotationX: 0,
              rotationY: 0,
              z: 0,
              duration: 0.6,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "transform",
            });
            if (innerImage) {
              gsap.to(innerImage, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.65,
                ease: "power3.out",
                overwrite: "auto",
                clearProps: "transform",
              });
            }
          };
          element.addEventListener("pointermove", move);
          element.addEventListener("pointerleave", leave);
          bindings.push(() => {
            element.removeEventListener("pointermove", move);
            element.removeEventListener("pointerleave", leave);
            element.style.removeProperty("--glare-opacity");
            gsap.killTweensOf(element);
            gsap.set(element, { clearProps: "transform" });
            if (innerImage) {
              gsap.killTweensOf(innerImage);
              gsap.set(innerImage, { clearProps: "transform" });
            }
          });
        });
      };

      bindTilt(".project-tabs--plates button", { maxTilt: 4.5, perspective: 900, liftZ: 10 });
      bindTilt(".build-record__grid article", { maxTilt: 3.5, perspective: 1050, liftZ: 12 });
      bindTilt(".craft-grid article", { maxTilt: 3, perspective: 950, liftZ: 8 });
      bindTilt(".portfolio-case, .experience-detail", { maxTilt: 1.6, perspective: 1300, liftZ: 0 });
      bindTilt(".project-stage", { maxTilt: 1.6, perspective: 1400, innerParallax: false });

      // Magnetic spring pull on key CTAs and interactive buttons
      document.querySelectorAll(".hero-actions a, .project-arrows button, .contact-link, .copy-email-btn, .back-to-top, .portfolio-chat__launcher").forEach((element) => {
        const move = (event) => {
          const bounds = element.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          gsap.to(element, {
            x: x * 9,
            y: y * 6,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        };
        const leave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            duration: 0.55,
            ease: "elastic.out(1, 0.45)",
            overwrite: "auto",
            clearProps: "transform",
          });
        };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        bindings.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(element);
          gsap.set(element, { clearProps: "transform" });
        });
      });

      cleanup = () => {
        bindings.forEach((unbind) => unbind());
        context.revert();
        lenis.destroy();
      };
    };

    const refresh = () => {
      setup().catch(() => { /* Native scrolling remains available. */ });
    };
    media.addEventListener("change", refresh);
    refresh();
    return () => {
      disposed = true;
      generation += 1;
      media.removeEventListener("change", refresh);
      cleanup?.();
    };
  }, []);

  return null;
}
