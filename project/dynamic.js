/* ============================================================
   Dynamic layer — reactive cursor, spotlight field, tilt,
   magnetic, parallax, kinetic headline.
   Event-driven first; rAF used only as on-demand smoothing
   that self-stops, so nothing runs hot in the background.
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function motion() { return root.getAttribute("data-motion") || "full"; }
  function rich() { return finePointer && !reduce && motion() === "full"; }
  function soft() { return !reduce && (motion() === "full" || motion() === "subtle"); }

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let moved = false, rafAlive = false;

  const field = document.getElementById("field");
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const progress = document.getElementById("scrollProgress");

  /* ---------------------------------------------------------
     Cursor + spotlight
  --------------------------------------------------------- */
  let rx = mx, ry = my, rs = 1, rsTarget = 1;

  function placeDot() { if (dot) dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)"; }
  function placeRing() { if (ring) ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0) scale(" + rs + ")"; }
  function spotlight() {
    if (field && motion() === "full") {
      field.style.setProperty("--sx", (mx / window.innerWidth) * 100 + "%");
      field.style.setProperty("--sy", (my / window.innerHeight) * 100 + "%");
    }
  }
  function showCursor() {
    if (!rich()) return;
    if (dot) dot.style.opacity = "1";
    if (ring) ring.style.opacity = "1";
    document.body.classList.add("cursor-on");
  }

  document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY;
    placeDot();
    spotlight();
    if (!rafAlive) { rx = mx; ry = my; placeRing(); }
    if (!moved) { moved = true; }
    showCursor();
    ensureLoop();
  }, { passive: true });

  document.addEventListener("mouseleave", function () {
    if (dot) dot.style.opacity = "0";
    if (ring) ring.style.opacity = "0";
  });
  document.addEventListener("mouseenter", function () { if (moved) showCursor(); });

  document.addEventListener("mouseover", function (e) {
    if (!rich() || !ring) return;
    const card = e.target.closest(".proj-card");
    const hot = e.target.closest("a, button, .magnetic, .chip, .tag, image-slot");
    ring.classList.remove("is-hot", "is-view");
    if (card) { ring.classList.add("is-view"); rsTarget = 2.5; }
    else if (hot) { ring.classList.add("is-hot"); rsTarget = 1.55; }
    else { rsTarget = 1; }
    ensureLoop();
  });

  /* ---------------------------------------------------------
     Magnetic elements
  --------------------------------------------------------- */
  function initMagnetic() {
    const sel = ".btn, .social-link, .theme-toggle, .nav-links a, .cl, .contact-mail, .to-top, .menu-btn, .brand";
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.dataset.mag) return;
      el.dataset.mag = "1";
      el.classList.add("magnetic");
      el.addEventListener("mousemove", function (e) {
        if (!soft()) return;
        const r = el.getBoundingClientRect();
        const relX = e.clientX - (r.left + r.width / 2);
        const relY = e.clientY - (r.top + r.height / 2);
        const k = motion() === "subtle" ? 0.16 : 0.32;
        el.style.transition = "transform 0s";
        el.style.transform = "translate(" + relX * k + "px," + relY * k * 0.7 + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
        el.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------
     3D tilt + glare on project cards
  --------------------------------------------------------- */
  function initTilt() {
    document.querySelectorAll(".proj-card").forEach(function (card) {
      if (card.dataset.tilt) return;
      card.dataset.tilt = "1";
      const glare = document.createElement("div");
      glare.className = "glare";
      card.appendChild(glare);
      card.addEventListener("mousemove", function (e) {
        if (!rich()) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transition = "transform 0s";
        card.style.transform =
          "perspective(1000px) rotateX(" + (0.5 - py) * 7 + "deg) rotateY(" + (px - 0.5) * 7 + "deg) translateY(-4px)";
        glare.style.setProperty("--mx", px * 100 + "%");
        glare.style.setProperty("--my", py * 100 + "%");
        glare.style.opacity = "1";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transition = "transform 0.6s cubic-bezier(0.22,1,0.36,1)";
        card.style.transform = "";
        glare.style.opacity = "0";
      });
    });
  }

  /* ---------------------------------------------------------
     Scroll progress + parallax (event-driven)
  --------------------------------------------------------- */
  const deco = document.querySelector(".portrait-deco");
  const frame = document.querySelector(".portrait-frame");
  const badge = document.querySelector(".portrait-badge");

  function onScroll() {
    const y = window.scrollY;
    if (progress && motion() !== "off") {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
    if (!soft()) return;
    const k = motion() === "subtle" ? 0.5 : 1;
    if (deco) deco.style.transform = "translateY(" + y * 0.08 * k + "px)";
    if (frame) frame.style.transform = "translateY(" + -y * 0.035 * k + "px)";
    if (badge) badge.style.transform = "translate(-50%," + -y * 0.06 * k + "px)";
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------------------------------------------------
     Kinetic hero headline (only when transitions truly advance)
  --------------------------------------------------------- */
  function initKinetic() {
    if (reduce || motion() === "off") return;
    if (!root.classList.contains("fx")) return;
    const h1 = document.querySelector(".hero h1");
    if (!h1 || h1.dataset.kin) return;
    h1.dataset.kin = "1";
    root.classList.add("kin");
    h1.innerHTML =
      '<span class="kin-line"><span class="kin-word">Kushagra</span> <span class="kin-word">Kartikey</span></span>' +
      '<span class="kin-line"><span class="kin-word line2">Suman.</span></span>';
    h1.querySelectorAll(".kin-word").forEach(function (w, i) {
      setTimeout(function () { w.classList.add("lit"); }, 240 + i * 120);
    });
  }

  /* ---------------------------------------------------------
     On-demand rAF (ring smoothing only; self-stops)
  --------------------------------------------------------- */
  let rafId = null;
  function loop() {
    rafAlive = true;
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    rs += (rsTarget - rs) * 0.22;
    placeRing();
    const settled = Math.abs(mx - rx) < 0.4 && Math.abs(my - ry) < 0.4 && Math.abs(rsTarget - rs) < 0.01;
    if (settled) { placeRing(); rafId = null; }
    else { rafId = requestAnimationFrame(loop); }
  }
  function ensureLoop() { if (rafId == null) rafId = requestAnimationFrame(loop); }

  /* ---------------------------------------------------------
     Motion refresh + boot
  --------------------------------------------------------- */
  function refreshMotion() {
    if (!rich()) {
      document.body.classList.remove("cursor-on");
      if (dot) dot.style.opacity = "0";
      if (ring) ring.style.opacity = "0";
    } else if (moved) { showCursor(); }
    onScroll();
  }

  initMagnetic();
  initTilt();
  onScroll();
  setTimeout(initKinetic, 320);
  window.addEventListener("tweak:change", refreshMotion);
})();
