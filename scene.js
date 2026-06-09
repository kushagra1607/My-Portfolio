/* ============================================================
   scene.js — Immersive WebGL background (Three.js)
   A crystal-lattice icosahedron wrapped in a wireframe shell,
   floating inside a drifting particle nebula. Reacts to pointer
   (parallax) and scroll (rotation + camera dolly).

   Built with guidance from claudedesignskills/threejs-webgl.
   Loaded as an ES module via the import map in index.html.
   Degrades gracefully: bails to the CSS .bg-fallback gradient
   on no-WebGL, coarse pointers, or prefers-reduced-motion.
   ============================================================ */
import * as THREE from "three";

(function () {
  "use strict";

  const canvas = document.getElementById("bg");
  if (!canvas) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // WebGL capability probe — if it fails, leave the CSS gradient showing.
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (e) {
    canvas.style.display = "none";
    return;
  }

  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 9);

  // Read brand accent colors straight from the CSS tokens so the scene
  // recolors with the theme / any future accent change.
  function token(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  const cAccent = new THREE.Color(token("--accent", "#6d6bff"));
  const cAccent2 = new THREE.Color(token("--accent-2", "#b26bff"));
  const cAccent3 = new THREE.Color(token("--accent-3", "#2ad6ff"));

  /* ---------------------------------------------------------
     Central crystal: solid core + wireframe shell + glow edges
  --------------------------------------------------------- */
  const group = new THREE.Group();
  // Nudge the crystal slightly left of centre so it clears the right-side
  // hero portrait at every width (the photo frame can't move far on narrow
  // screens). HERO_SCALE shrinks it a touch for the same reason.
  group.position.x = -0.6;
  const HERO_SCALE = 0.82;
  scene.add(group);

  const coreGeo = new THREE.IcosahedronGeometry(2.05, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: cAccent.clone().multiplyScalar(0.5),
    metalness: 0.7,
    roughness: 0.25,
    flatShading: true,
    transparent: true,
    opacity: 0.92,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Wireframe shell slightly larger than the core — the "lattice".
  const shellGeo = new THREE.IcosahedronGeometry(2.5, 2);
  const shellMat = new THREE.MeshBasicMaterial({
    color: cAccent2,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  group.add(shell);

  // Bright vertex points on the lattice for a "nodes" feel.
  const nodeGeo = new THREE.IcosahedronGeometry(2.5, 2);
  const nodeMat = new THREE.PointsMaterial({
    color: cAccent3,
    size: 0.05,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
  });
  const nodes = new THREE.Points(nodeGeo, nodeMat);
  group.add(nodes);

  /* ---------------------------------------------------------
     Particle nebula — a slowly drifting starfield shell
  --------------------------------------------------------- */
  const COUNT = coarse ? 900 : 2200;
  const positions = new Float32Array(COUNT * 3);
  const pColors = new Float32Array(COUNT * 3);
  const palette = [cAccent, cAccent2, cAccent3];
  for (let i = 0; i < COUNT; i++) {
    // Distribute in a spherical shell around the crystal.
    const r = 6 + Math.random() * 16;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    const c = palette[i % palette.length];
    pColors[i * 3] = c.r;
    pColors[i * 3 + 1] = c.g;
    pColors[i * 3 + 2] = c.b;
  }
  const fieldGeo = new THREE.BufferGeometry();
  fieldGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  fieldGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
  const fieldMat = new THREE.PointsMaterial({
    size: 0.06,
    transparent: true,
    opacity: 0.55,
    vertexColors: true,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const field = new THREE.Points(fieldGeo, fieldMat);
  scene.add(field);

  /* ---------------------------------------------------------
     Lights
  --------------------------------------------------------- */
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.PointLight(cAccent3, 2.4, 60);
  key.position.set(6, 6, 8);
  scene.add(key);
  const fill = new THREE.PointLight(cAccent2, 2.0, 60);
  fill.position.set(-7, -4, 4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(cAccent, 1.1);
  rim.position.set(0, 5, -8);
  scene.add(rim);

  /* ---------------------------------------------------------
     Interaction state
  --------------------------------------------------------- */
  let targetX = 0, targetY = 0;   // pointer parallax targets
  let curX = 0, curY = 0;
  let scrollN = 0;                 // normalized scroll 0..1
  let scrollTargetN = 0;

  if (!coarse) {
    window.addEventListener("mousemove", function (e) {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollTargetN = h > 0 ? window.scrollY / h : 0;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener("resize", resize);

  // Recolor when the theme toggles (light mode dims the core a touch).
  window.addEventListener("themechange", function () {
    const lightMode = document.documentElement.getAttribute("data-theme") === "light";
    fieldMat.opacity = lightMode ? 0.4 : 0.55;
    shellMat.opacity = lightMode ? 0.2 : 0.28;
    coreMat.opacity = lightMode ? 0.8 : 0.92;
  });

  /* ---------------------------------------------------------
     Render loop
  --------------------------------------------------------- */
  const clock = new THREE.Clock();
  let running = true;

  // Pause rendering when the tab is hidden — saves battery / GPU.
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    if (running) { clock.getDelta(); animate(); }
  });

  function animate() {
    if (!running) return;
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth the pointer + scroll values.
    curX += (targetX - curX) * 0.05;
    curY += (targetY - curY) * 0.05;
    scrollN += (scrollTargetN - scrollN) * 0.06;

    // Crystal: idle spin + pointer tilt + scroll-driven rotation.
    const spin = reduce ? 0 : t * 0.12;
    group.rotation.y = spin + curX * 0.6 + scrollN * Math.PI * 1.4;
    group.rotation.x = curY * 0.4 + scrollN * 0.8;
    shell.rotation.y = -spin * 1.6;
    shell.rotation.z = spin * 0.5;
    nodes.rotation.copy(shell.rotation);

    // Gentle breathing scale, plus it recedes as you scroll down.
    const breathe = reduce ? 1 : 1 + Math.sin(t * 0.8) * 0.03;
    const s = HERO_SCALE * breathe * (1 - scrollN * 0.28);
    group.scale.setScalar(s);

    // Nebula drifts slowly the opposite way for depth.
    if (!reduce) {
      field.rotation.y = -t * 0.02 + curX * 0.15;
      field.rotation.x = curY * 0.1;
    }

    // Camera dolly + parallax.
    camera.position.x += (curX * 0.8 - camera.position.x) * 0.05;
    camera.position.y += (-curY * 0.6 - camera.position.y) * 0.05;
    camera.position.z = 9 + scrollN * 3.5;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();

  // Expose a tiny handle for debugging / future hooks.
  window.__scene = { scene, camera, renderer, group };
})();
