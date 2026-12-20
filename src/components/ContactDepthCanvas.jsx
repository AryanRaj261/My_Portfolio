import { useEffect, useRef } from "react";

// Lightweight 3D-projected particle constellation for the contact horizon.
// Runs on a single 2D canvas so it adds ambient depth without an extra WebGL context.
export function ContactDepthCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 701px)");

    const nodeCount = 56;
    const nodes = Array.from({ length: nodeCount }, (_, index) => {
      const angle = (index / nodeCount) * Math.PI * 2;
      const radius = 140 + (index % 7) * 58;
      return {
        x: Math.cos(angle * 3.1) * radius * 1.45,
        y: (Math.sin(index * 1.73) * 0.5) * 320,
        z: Math.sin(angle * 2.4) * 260 + 260,
        speed: 0.14 + (index % 5) * 0.04,
        phase: index * 0.7,
        size: 1.4 + (index % 3) * 0.65,
      };
    });

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let elapsed = 0;
    let lastTime = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const getColors = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? { dot: "64, 106, 88", line: "82, 125, 104" }
        : { dot: "196, 222, 208", line: "152, 208, 179" };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const drawFrame = () => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const { dot, line } = getColors();
      const fov = 420;
      const rotY = elapsed * 0.08 + smoothX * 0.25;
      const rotX = smoothY * 0.14;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const centerX = width * 0.72;
      const centerY = height * 0.52;

      const projected = nodes.map((item) => {
        const yFloat = item.y + Math.sin(elapsed * item.speed * 4 + item.phase) * 18;
        const zBase = item.z - 260;
        const x1 = item.x * cosY - zBase * sinY;
        const z1 = item.x * sinY + zBase * cosY;
        const y1 = yFloat * cosX - z1 * sinX;
        const z2 = yFloat * sinX + z1 * cosX + 460;
        if (z2 < 60) return null;
        const scale = fov / z2;
        return {
          sx: centerX + x1 * scale,
          sy: centerY + y1 * scale,
          scale,
          depth: Math.max(0, Math.min(1, 1 - z2 / 860)),
          size: item.size,
        };
      }).filter(Boolean);

      context.lineWidth = 1;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 135 * 135) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / 135) * Math.min(a.depth, b.depth) * 0.26;
            if (alpha > 0.01) {
              context.strokeStyle = `rgba(${line}, ${alpha.toFixed(3)})`;
              context.beginPath();
              context.moveTo(a.sx, a.sy);
              context.lineTo(b.sx, b.sy);
              context.stroke();
            }
          }
        }
      }

      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        const radius = Math.max(0.8, p.size * p.scale * 1.45);
        const alpha = 0.22 + p.depth * 0.56;
        context.fillStyle = `rgba(${dot}, ${alpha.toFixed(3)})`;
        context.beginPath();
        context.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const tick = (now = performance.now()) => {
      frame = 0;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;
      drawFrame();
      if (visible && !document.hidden && !reducedMotion.matches && desktop.matches) {
        frame = requestAnimationFrame(tick);
      }
    };

    const updateState = () => {
      const shouldRun = visible && !document.hidden && !reducedMotion.matches && desktop.matches;
      if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      if (shouldRun && !frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
      if (!shouldRun) drawFrame();
    };

    const move = (event) => {
      if (reducedMotion.matches) return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const resizeObserver = new ResizeObserver(resize);
    const themeObserver = new MutationObserver(drawFrame);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      updateState();
    }, { threshold: 0.05 });

    resizeObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    intersection.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", updateState);
    reducedMotion.addEventListener("change", updateState);
    desktop.addEventListener("change", updateState);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", updateState);
      reducedMotion.removeEventListener("change", updateState);
      desktop.removeEventListener("change", updateState);
    };
  }, []);

  return <canvas ref={canvasRef} className="contact-depth-canvas" aria-hidden="true" />;
}
