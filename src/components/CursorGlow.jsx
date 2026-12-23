import { useEffect, useRef } from "react";

// Desktop-only ambient cursor spotlight + subtle interactive ring.
// Uses pure transform3d in a damped rAF loop with zero layout thrash.
export function CursorGlow() {
  const auraRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
    );
    if (!media.matches) return undefined;

    const aura = auraRef.current;
    const ring = ringRef.current;
    if (!aura || !ring) return undefined;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let auraX = targetX;
    let auraY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let active = false;
    let hoveringInteractive = false;
    let pressing = false;
    let frame = 0;

    const render = () => {
      frame = 0;
      auraX += (targetX - auraX) * 0.085;
      auraY += (targetY - auraY) * 0.085;
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;

      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      const scale = pressing ? 0.78 : hoveringInteractive ? 1.85 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;

      const dx = Math.abs(targetX - auraX) + Math.abs(targetY - auraY);
      const rdx = Math.abs(targetX - ringX) + Math.abs(targetY - ringY);
      if (active && (dx > 0.35 || rdx > 0.25)) {
        frame = requestAnimationFrame(render);
      }
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        active = true;
        auraX = targetX;
        auraY = targetY;
        ringX = targetX;
        ringY = targetY;
        aura.dataset.visible = "true";
        ring.dataset.visible = "true";
      }
      const isInteractive = Boolean(
        event.target?.closest?.("a, button, input, [role='tab'], .project-stage, .build-record__grid article"),
      );
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        ring.dataset.hover = isInteractive ? "true" : "false";
      }
      kick();
    };

    const onLeave = () => {
      active = false;
      aura.dataset.visible = "false";
      ring.dataset.visible = "false";
    };

    const onDown = () => {
      pressing = true;
      ring.dataset.press = "true";
      kick();
    };
    const onUp = () => {
      pressing = false;
      ring.dataset.press = "false";
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="cursor-fx" aria-hidden="true">
      <span ref={auraRef} className="cursor-fx__aura" data-visible="false" />
      <span ref={ringRef} className="cursor-fx__ring" data-visible="false" data-hover="false" />
    </div>
  );
}
