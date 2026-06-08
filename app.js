/* ============================================================
   app.js — Portfolio interactions for the 3D rebuild
   Theme · nav · scroll-spy · GSAP reveals · count-up · custom
   cursor · magnetic elements · 3D card tilt + glare.
   GSAP/ScrollTrigger are used when present (loaded via CDN);
   everything degrades to a plain scroll handler otherwise.
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";

  /* ---------- Theme ----------
     Default to the immersive dark experience for first-time visitors;
     honor a previously saved choice if one exists. */
  const stored = localStorage.getItem("kks-theme");
  root.setAttribute("data-theme", stored === "light" ? "light" : "dark");

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("kks-theme", next);
      window.dispatchEvent(new CustomEvent("themechange"));
    });
  }

  /* ---------- Nav scrolled state ---------- */
  const nav = document.getElementById("nav");
  function navScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 10); }
  navScroll();
  window.addEventListener("scroll", navScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () { mobileMenu.classList.toggle("open"); });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { mobileMenu.classList.remove("open"); });
    });
  }

  /* ---------- Scroll spy ---------- */
  const navLinkMap = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    navLinkMap[a.getAttribute("href").replace("#", "")] = a;
  });
  const spySections = ["work", "about", "skills", "experience", "contact"]
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function scrollSpy() {
    const mid = window.scrollY + window.innerHeight * 0.4;
    let current = null;
    spySections.forEach(function (s) { if (s.offsetTop <= mid) current = s.id; });
    Object.keys(navLinkMap).forEach(function (id) {
      navLinkMap[id].classList.toggle("active", id === current);
    });
  }
  window.addEventListener("scroll", scrollSpy, { passive: true });
  scrollSpy();

  /* ---------- Scroll progress ---------- */
  const progress = document.getElementById("scrollProgress");
  function updateProgress() {
    if (!progress) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------- Reveal on scroll ---------- */
  const reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!reduce) {
    root.classList.add("fx");
    if (hasGSAP && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      reveals.forEach(function (el) {
        window.ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: function () { el.classList.add("in"); },
        });
      });
    } else {
      // Fallback: getBoundingClientRect scroll handler (works everywhere).
      const checkReveals = function () {
        const vh = window.innerHeight || root.clientHeight;
        for (let i = reveals.length - 1; i >= 0; i--) {
          const r = reveals[i].getBoundingClientRect();
          if (r.top < vh * 0.9 && r.bottom > 0) {
            reveals[i].classList.add("in");
            reveals.splice(i, 1);
          }
        }
      };
      checkReveals();
      window.addEventListener("scroll", checkReveals, { passive: true });
      window.addEventListener("resize", checkReveals);
    }
  }

  /* ---------- Count-up stats ---------- */
  const statsRow = document.getElementById("statsRow");
  const counters = statsRow
    ? Array.prototype.slice.call(statsRow.querySelectorAll("[data-count]"))
    : [];
  let countersDone = false;
  function animateCount(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    const dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    const start = performance.now();
    const dur = 1500;
    function fmt(n) { return dec > 0 ? n.toFixed(dec) : Math.round(n).toLocaleString("en-US"); }
    function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function maybeCount() {
    if (countersDone || !statsRow || reduce) return;
    const r = statsRow.getBoundingClientRect();
    if (r.top < (window.innerHeight || root.clientHeight) * 0.85 && r.bottom > 0) {
      countersDone = true;
      counters.forEach(function (el) { el.textContent = "0"; animateCount(el); });
    }
  }
  maybeCount();
  window.addEventListener("scroll", maybeCount, { passive: true });

  /* ---------- Custom cursor ---------- */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my, rs = 1, rsTarget = 1, rafId = null, moved = false;

  function placeDot() { if (dot) dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)"; }
  function placeRing() { if (ring) ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0) scale(" + rs + ")"; }
  function ringLoop() {
    rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2; rs += (rsTarget - rs) * 0.22;
    placeRing();
    if (Math.abs(mx - rx) < 0.4 && Math.abs(my - ry) < 0.4 && Math.abs(rsTarget - rs) < 0.01) {
      placeRing(); rafId = null;
    } else { rafId = requestAnimationFrame(ringLoop); }
  }
  function ensureLoop() { if (rafId == null) rafId = requestAnimationFrame(ringLoop); }

  if (finePointer && !reduce && dot && ring) {
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      placeDot();
      if (rafId == null) { rx = mx; ry = my; placeRing(); }
      if (!moved) {
        moved = true;
        dot.style.opacity = "1"; ring.style.opacity = "1";
        document.body.classList.add("cursor-on");
      }
      ensureLoop();
    }, { passive: true });

    document.addEventListener("mouseover", function (e) {
      const card = e.target.closest(".proj-card");
      const hot = e.target.closest("a, button, .magnetic, .chip, .tag, image-slot");
      ring.classList.remove("is-hot", "is-view");
      if (card) { ring.classList.add("is-view"); rsTarget = 2.5; }
      else if (hot) { ring.classList.add("is-hot"); rsTarget = 1.55; }
      else { rsTarget = 1; }
      ensureLoop();
    });

    document.addEventListener("mouseleave", function () {
      dot.style.opacity = "0"; ring.style.opacity = "0";
    });
    document.addEventListener("mouseenter", function () {
      if (moved) { dot.style.opacity = "1"; ring.style.opacity = "1"; }
    });
  }

  /* ---------- Magnetic elements ---------- */
  if (finePointer && !reduce) {
    const sel = ".btn, .social-link, .theme-toggle, .nav-links a, .cl, .contact-mail, .to-top, .brand";
    document.querySelectorAll(sel).forEach(function (el) {
      el.classList.add("magnetic");
      el.addEventListener("mousemove", function (e) {
        const r = el.getBoundingClientRect();
        const relX = e.clientX - (r.left + r.width / 2);
        const relY = e.clientY - (r.top + r.height / 2);
        el.style.transition = "transform 0s";
        el.style.transform = "translate(" + relX * 0.3 + "px," + relY * 0.22 + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
        el.style.transform = "";
      });
    });
  }

  /* ---------- 3D tilt + glare on project cards ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll(".proj-card").forEach(function (card) {
      const glare = document.createElement("div");
      glare.className = "glare";
      card.appendChild(glare);
      card.addEventListener("mousemove", function (e) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transition = "transform 0s";
        card.style.transform =
          "perspective(1100px) rotateX(" + (0.5 - py) * 8 + "deg) rotateY(" +
          (px - 0.5) * 8 + "deg) translateY(-4px)";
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

    /* Portrait frame parallax tilt */
    const frame = document.querySelector(".portrait-frame");
    const portraitWrap = document.querySelector(".hero-portrait");
    if (frame && portraitWrap) {
      portraitWrap.addEventListener("mousemove", function (e) {
        const r = portraitWrap.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transition = "transform 0s";
        frame.style.transform =
          "rotateY(" + px * 14 + "deg) rotateX(" + -py * 14 + "deg) translateZ(20px)";
      });
      portraitWrap.addEventListener("mouseleave", function () {
        frame.style.transition = "transform 0.6s cubic-bezier(0.22,1,0.36,1)";
        frame.style.transform = "";
      });
    }
  }

  /* ---------- Hero headline scroll parallax (GSAP) ---------- */
  if (hasGSAP && window.ScrollTrigger && !reduce) {
    window.gsap.to(".hero-intro", {
      yPercent: -12, opacity: 0.6, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    window.gsap.to(".hero-portrait", {
      yPercent: 14, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }
})();
