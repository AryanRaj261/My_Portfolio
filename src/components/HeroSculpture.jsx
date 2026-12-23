import { useEffect, useRef } from "react";
import { WebGLRenderer } from "three128/src/renderers/WebGLRenderer.js";
import { Scene } from "three128/src/scenes/Scene.js";
import { PerspectiveCamera } from "three128/src/cameras/PerspectiveCamera.js";
import { Group } from "three128/src/objects/Group.js";
import { Mesh } from "three128/src/objects/Mesh.js";
import { LineSegments } from "three128/src/objects/LineSegments.js";
import { Points } from "three128/src/objects/Points.js";
import { BufferGeometry } from "three128/src/core/BufferGeometry.js";
import { Float32BufferAttribute } from "three128/src/core/BufferAttribute.js";
import { MeshStandardMaterial } from "three128/src/materials/MeshStandardMaterial.js";
import { MeshBasicMaterial } from "three128/src/materials/MeshBasicMaterial.js";
import { LineBasicMaterial } from "three128/src/materials/LineBasicMaterial.js";
import { PointsMaterial } from "three128/src/materials/PointsMaterial.js";
import { TorusKnotGeometry } from "three128/src/geometries/TorusKnotGeometry.js";
import { TorusGeometry } from "three128/src/geometries/TorusGeometry.js";
import { IcosahedronGeometry } from "three128/src/geometries/IcosahedronGeometry.js";
import { WireframeGeometry } from "three128/src/geometries/WireframeGeometry.js";
import { SphereGeometry } from "three128/src/geometries/SphereGeometry.js";
import { AmbientLight } from "three128/src/lights/AmbientLight.js";
import { DirectionalLight } from "three128/src/lights/DirectionalLight.js";
import { PointLight } from "three128/src/lights/PointLight.js";

function getThemePalette(theme) {
  if (theme === "light") {
    return {
      coreColor: 0x3b6f59,
      coreEmissive: 0x163126,
      ringPrimary: 0x4b7f68,
      ringSecondary: 0x2f5a47,
      wireColor: 0x52806b,
      nodeColor: 0x264b3b,
      particleColor: 0x4e826b,
      ambient: 0xcfe0d6,
      keyLight: 0xffffff,
      rimCool: 0x71b393,
      rimWarm: 0xd9e8de,
      ringOpacity: 0.42,
      wireOpacity: 0.16,
      particleOpacity: 0.55,
    };
  }
  return {
    coreColor: 0x9cc9b2,
    coreEmissive: 0x152c23,
    ringPrimary: 0xc6edda,
    ringSecondary: 0x78b89b,
    wireColor: 0xb7e4cd,
    nodeColor: 0xe6fff2,
    particleColor: 0xcbeee0,
    ambient: 0x8ea99d,
    keyLight: 0xeffef5,
    rimCool: 0x7cc8a7,
    rimWarm: 0xd8f3e4,
    ringOpacity: 0.52,
    wireOpacity: 0.14,
    particleOpacity: 0.65,
  };
}

export function HeroSculpture({ paused = false }) {
  const container = useRef(null);
  const pausedRef = useRef(paused);
  const updateRef = useRef(null);

  useEffect(() => {
    pausedRef.current = paused;
    updateRef.current?.();
  }, [paused]);

  useEffect(() => {
    const node = container.current;
    if (!node) return undefined;
    let renderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    node.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 8.4;

    const palette = getThemePalette(document.documentElement.getAttribute("data-theme"));

    const sculpture = new Group();
    scene.add(sculpture);

    // Sculpted metallic core
    const knotGeometry = new TorusKnotGeometry(1.12, 0.28, 200, 28, 2, 3);
    const knotMaterial = new MeshStandardMaterial({
      color: palette.coreColor,
      emissive: palette.coreEmissive,
      emissiveIntensity: 0.55,
      metalness: 0.82,
      roughness: 0.22,
    });
    const knot = new Mesh(knotGeometry, knotMaterial);
    sculpture.add(knot);

    // Outer faceted geodesic wireframe shell
    const icosaBase = new IcosahedronGeometry(2.05, 1);
    const wireGeometry = new WireframeGeometry(icosaBase);
    icosaBase.dispose();
    const wireMaterial = new LineBasicMaterial({
      color: palette.wireColor,
      transparent: true,
      opacity: palette.wireOpacity,
    });
    const wireShell = new LineSegments(wireGeometry, wireMaterial);
    sculpture.add(wireShell);

    // Primary orbital ring + glowing satellite nodes
    const ringGroupPrimary = new Group();
    const ringGeometry = new TorusGeometry(2.22, 0.009, 10, 160);
    const ringMaterial = new MeshBasicMaterial({
      color: palette.ringPrimary,
      transparent: true,
      opacity: palette.ringOpacity,
    });
    const ringPrimary = new Mesh(ringGeometry, ringMaterial);
    ringGroupPrimary.rotation.x = 1.12;
    ringGroupPrimary.rotation.y = 0.28;
    ringGroupPrimary.add(ringPrimary);

    const nodeGeometry = new SphereGeometry(0.055, 16, 16);
    const nodeMaterial = new MeshBasicMaterial({ color: palette.nodeColor });
    const satA = new Mesh(nodeGeometry, nodeMaterial);
    satA.position.set(2.22, 0, 0);
    const satB = new Mesh(nodeGeometry, nodeMaterial);
    satB.position.set(-2.22, 0, 0);
    satB.scale.setScalar(0.7);
    ringGroupPrimary.add(satA, satB);
    sculpture.add(ringGroupPrimary);

    // Secondary tilted gyroscopic ring
    const ringGroupSecondary = new Group();
    const ringSecGeometry = new TorusGeometry(2.58, 0.006, 8, 160);
    const ringSecMaterial = new MeshBasicMaterial({
      color: palette.ringSecondary,
      transparent: true,
      opacity: palette.ringOpacity * 0.68,
    });
    const ringSecondary = new Mesh(ringSecGeometry, ringSecMaterial);
    ringGroupSecondary.rotation.x = 0.55;
    ringGroupSecondary.rotation.y = -0.82;
    ringGroupSecondary.add(ringSecondary);

    const satC = new Mesh(nodeGeometry, nodeMaterial);
    satC.position.set(0, 2.58, 0);
    satC.scale.setScalar(0.8);
    ringGroupSecondary.add(satC);
    sculpture.add(ringGroupSecondary);

    // Floating 3D depth particle cloud
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.4 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new BufferGeometry();
    particleGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    const particleMaterial = new PointsMaterial({
      color: palette.particleColor,
      size: 0.042,
      transparent: true,
      opacity: palette.particleOpacity,
      depthWrite: false,
    });
    const particles = new Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Three-point + moving accent lighting
    const ambientLight = new AmbientLight(palette.ambient, 0.78);
    scene.add(ambientLight);
    const keyLight = new DirectionalLight(palette.keyLight, 2.4);
    keyLight.position.set(-3.2, 4.4, 5.2);
    scene.add(keyLight);
    const rimCool = new PointLight(palette.rimCool, 2.8, 22);
    rimCool.position.set(3.2, -2.4, 2.2);
    scene.add(rimCool);
    const rimWarm = new PointLight(palette.rimWarm, 1.8, 18);
    rimWarm.position.set(-3.0, -1.8, 3.6);
    scene.add(rimWarm);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 801px)");

    let frame = 0;
    let visible = true;
    let contextLost = false;
    let targetX = 0;
    let targetY = 0;
    let prevPointerX = 0;
    let pointerVelocity = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollRatio = 0;
    let smoothScroll = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const applyTheme = () => {
      const next = getThemePalette(document.documentElement.getAttribute("data-theme"));
      knotMaterial.color.setHex(next.coreColor);
      knotMaterial.emissive.setHex(next.coreEmissive);
      ringMaterial.color.setHex(next.ringPrimary);
      ringMaterial.opacity = next.ringOpacity;
      ringSecMaterial.color.setHex(next.ringSecondary);
      ringSecMaterial.opacity = next.ringOpacity * 0.68;
      wireMaterial.color.setHex(next.wireColor);
      wireMaterial.opacity = next.wireOpacity;
      nodeMaterial.color.setHex(next.nodeColor);
      particleMaterial.color.setHex(next.particleColor);
      particleMaterial.opacity = next.particleOpacity;
      ambientLight.color.setHex(next.ambient);
      keyLight.color.setHex(next.keyLight);
      rimCool.color.setHex(next.rimCool);
      rimWarm.color.setHex(next.rimWarm);
      draw();
    };

    const draw = () => renderer.render(scene, camera);

    const resize = () => {
      const { width, height } = node.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw();
    };

    const observer = new ResizeObserver(resize);
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const move = (event) => {
      if (reducedMotion.matches || pausedRef.current) return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      pointerVelocity = Math.max(-0.18, Math.min(0.18, (nx - prevPointerX) * 2.4));
      prevPointerX = nx;
      targetY = nx * 0.78;
      targetX = ny * 0.52;
    };

    const onScroll = () => {
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    };

    const render = (now = performance.now()) => {
      frame = 0;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      smoothX += (targetX - smoothX) * 0.055;
      smoothY += (targetY - smoothY) * 0.055;
      smoothScroll += (scrollRatio - smoothScroll) * 0.08;
      pointerVelocity *= 0.94;

      knot.rotation.y += dt * 0.26 + pointerVelocity * dt * 2.2;
      knot.rotation.x += dt * 0.09;

      wireShell.rotation.y -= dt * 0.1 + pointerVelocity * dt * 0.9;
      wireShell.rotation.x += dt * 0.055;
      const wireScale = 1 + Math.sin(elapsed * 1.05) * 0.032 + smoothScroll * 0.16;
      wireShell.scale.setScalar(wireScale);

      ringGroupPrimary.rotation.z += dt * 0.26;
      ringGroupSecondary.rotation.z -= dt * 0.19;
      ringGroupSecondary.rotation.x = 0.55 + Math.sin(elapsed * 0.52) * 0.11;

      sculpture.rotation.x = smoothX + smoothScroll * 0.62;
      sculpture.rotation.y = smoothY * 0.95 + smoothScroll * 0.75;
      sculpture.rotation.z = smoothY * 0.28 + Math.sin(elapsed * 0.35) * 0.04;
      sculpture.position.y = Math.sin(elapsed * 0.9) * 0.15 - smoothScroll * 0.65;

      particles.rotation.y = elapsed * 0.05 + smoothY * 0.4;
      particles.rotation.x = smoothX * 0.3 + smoothScroll * 0.28;
      particleMaterial.size = 0.04 + Math.sin(elapsed * 1.8) * 0.008;

      // Dual orbiting rim lights for alive metallic reflections
      rimCool.position.x = Math.cos(elapsed * 0.65) * 3.6;
      rimCool.position.y = Math.sin(elapsed * 0.48) * 2.6;
      rimWarm.position.x = Math.cos(elapsed * 0.42 + Math.PI) * 3.2;
      rimWarm.position.y = Math.sin(elapsed * 0.58 + 1.1) * 2.2;

      camera.position.z = 8.4 - smoothScroll * 1.35;
      camera.position.x = smoothY * 0.4;
      camera.lookAt(0, sculpture.position.y * 0.18, 0);

      draw();
      if (visible && !document.hidden && !reducedMotion.matches && !pausedRef.current && desktop.matches) {
        frame = requestAnimationFrame(render);
      }
    };

    const updateAnimation = () => {
      const shouldRun = visible && !contextLost && !document.hidden && !reducedMotion.matches && !pausedRef.current && desktop.matches;
      if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      if (shouldRun && !frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(render);
      }
      if (visible && !contextLost && (reducedMotion.matches || pausedRef.current)) draw();
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      contextLost = true;
      updateAnimation();
    };
    const handleContextRestored = () => {
      contextLost = false;
      resize();
      updateAnimation();
    };

    updateRef.current = updateAnimation;

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      updateAnimation();
    });

    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);
    observer.observe(node);
    intersection.observe(node);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", updateAnimation);
    reducedMotion.addEventListener("change", updateAnimation);
    desktop.addEventListener("change", updateAnimation);
    onScroll();
    resize();
    updateAnimation();

    return () => {
      cancelAnimationFrame(frame);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", updateAnimation);
      reducedMotion.removeEventListener("change", updateAnimation);
      desktop.removeEventListener("change", updateAnimation);
      updateRef.current = null;
      observer.disconnect();
      themeObserver.disconnect();
      intersection.disconnect();
      knotGeometry.dispose();
      wireGeometry.dispose();
      ringGeometry.dispose();
      ringSecGeometry.dispose();
      nodeGeometry.dispose();
      particleGeometry.dispose();
      knotMaterial.dispose();
      wireMaterial.dispose();
      ringMaterial.dispose();
      ringSecMaterial.dispose();
      nodeMaterial.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={container} className="hero-sculpture" aria-hidden="true" />;
}
