/* ============================================================
   Portfolio interactions
   Animations are progressive enhancement: content is fully
   visible by default and only animates in browsers that
   actually advance CSS transitions / rAF.
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const stored = localStorage.getItem("kks-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("kks-theme", next);
  });

  /* ---------- Nav scrolled state ---------- */
  const nav = document.getElementById("nav");
  const onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 10); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  menuBtn.addEventListener("click", function () { mobileMenu.classList.toggle("open"); });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { mobileMenu.classList.remove("open"); });
  });

  /* ---------- Active nav link via scroll spy ---------- */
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

  /* ---------- Capability probe ----------
     CSS transitions don't advance in every render context. Only opt into
     entrance animations + count-up when we can confirm transitions run. */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  const statsRow = document.getElementById("statsRow");
  const counters = statsRow ? Array.prototype.slice.call(statsRow.querySelectorAll("[data-count]")) : [];

  function checkReveals() {
    const vh = window.innerHeight || root.clientHeight;
    for (let i = reveals.length - 1; i >= 0; i--) {
      const r = reveals[i].getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        reveals[i].classList.add("in");
        reveals.splice(i, 1);
      }
    }
  }

  function animateCount(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    const dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    const start = performance.now();
    const dur = 1400;
    function fmt(n) { return dec > 0 ? n.toFixed(dec) : Math.round(n).toLocaleString("en-US"); }
    function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  let countersDone = false;
  function maybeCount() {
    if (countersDone || !statsRow) return;
    const r = statsRow.getBoundingClientRect();
    if (r.top < (window.innerHeight || root.clientHeight) * 0.85 && r.bottom > 0) {
      countersDone = true;
      counters.forEach(function (el) { el.textContent = "0"; animateCount(el); });
    }
  }

  function enableAnimations() {
    root.classList.add("fx");
    checkReveals();
    maybeCount();
    window.addEventListener("scroll", function () { checkReveals(); maybeCount(); }, { passive: true });
    window.addEventListener("resize", checkReveals);
  }

  if (reduce) {
    // honor reduced motion: everything already visible, numbers already final
    return;
  }

  // Probe: does a CSS transition actually advance? (setTimeout is reliable here.)
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;left:-9999px;top:0;width:2px;height:2px;opacity:0;transition:opacity 60ms linear;pointer-events:none;";
  document.body.appendChild(probe);
  void probe.offsetWidth;
  probe.style.opacity = "1";
  setTimeout(function () {
    const moved = parseFloat(getComputedStyle(probe).opacity) > 0.4;
    probe.remove();
    if (moved) enableAnimations();
    // if not moved: leave content static + numbers final (HTML defaults)
  }, 110);
})();
