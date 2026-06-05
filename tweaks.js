/* ============================================================
   Tweaks panel — expressive controls (vanilla, host protocol)
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const defaults = window.TWEAKS_DEFAULTS || { temperament: "editorial", accent: "indigo", density: "balanced", motion: "full" };
  let state = window.__tweakState || Object.assign({}, defaults);

  const TEMPERAMENTS = [
    { id: "editorial", label: "Editorial", sub: "Clean" },
    { id: "mono", label: "Mono", sub: "Technical" },
    { id: "warm", label: "Warm", sub: "Serif" }
  ];
  const DENSITIES = [
    { id: "airy", label: "Airy", sub: "Roomy" },
    { id: "balanced", label: "Balanced", sub: "Default" },
    { id: "compact", label: "Compact", sub: "Tight" }
  ];
  const MOTIONS = [
    { id: "full", label: "Full", sub: "Immersive" },
    { id: "subtle", label: "Subtle", sub: "Calm" },
    { id: "off", label: "Off", sub: "Static" }
  ];
  const ACCENTS = [
    { id: "indigo", color: "#3b4cf0" },
    { id: "emerald", color: "#1f9d57" },
    { id: "amber", color: "#bd7d09" },
    { id: "graphite", color: "#3b3b40" }
  ];

  /* ---------- Build panel ---------- */
  const panel = document.createElement("div");
  panel.id = "tweaksPanel";
  panel.innerHTML = [
    '<div class="tp-head">',
    '  <div class="tp-title"><span class="knob"></span> Tweaks</div>',
    '  <button class="tp-close" id="tpClose" aria-label="Close tweaks">',
    '    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    '  </button>',
    '</div>',
    '<div class="tp-body">',
    '  <div class="tp-group">',
    '    <div class="tp-label"><span class="l">Temperament</span><span class="v" id="vTemp"></span></div>',
    '    <div class="tp-seg" id="segTemp"></div>',
    '  </div>',
    '  <div class="tp-group">',
    '    <div class="tp-label"><span class="l">Accent</span><span class="v" id="vAccent"></span></div>',
    '    <div class="tp-swatches" id="swAccent"></div>',
    '  </div>',
    '  <div class="tp-group">',
    '    <div class="tp-label"><span class="l">Density</span><span class="v" id="vDens"></span></div>',
    '    <div class="tp-seg" id="segDens"></div>',
    '  </div>',
    '  <div class="tp-group">',
    '    <div class="tp-label"><span class="l">Motion</span><span class="v" id="vMotion"></span></div>',
    '    <div class="tp-seg" id="segMotion"></div>',
    '  </div>',
    '  <button class="tp-reset" id="tpReset">Reset to default</button>',
    '</div>'
  ].join("");
  document.body.appendChild(panel);

  const segTemp = panel.querySelector("#segTemp");
  const segDens = panel.querySelector("#segDens");
  const segMotion = panel.querySelector("#segMotion");
  const swAccent = panel.querySelector("#swAccent");
  const vTemp = panel.querySelector("#vTemp");
  const vAccent = panel.querySelector("#vAccent");
  const vDens = panel.querySelector("#vDens");
  const vMotion = panel.querySelector("#vMotion");

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  TEMPERAMENTS.forEach(function (t) {
    const b = document.createElement("button");
    b.innerHTML = t.label + '<span class="sub">' + t.sub + "</span>";
    b.dataset.id = t.id;
    b.addEventListener("click", function () { set("temperament", t.id); });
    segTemp.appendChild(b);
  });
  DENSITIES.forEach(function (d) {
    const b = document.createElement("button");
    b.innerHTML = d.label + '<span class="sub">' + d.sub + "</span>";
    b.dataset.id = d.id;
    b.addEventListener("click", function () { set("density", d.id); });
    segDens.appendChild(b);
  });
  MOTIONS.forEach(function (m) {
    const b = document.createElement("button");
    b.innerHTML = m.label + '<span class="sub">' + m.sub + "</span>";
    b.dataset.id = m.id;
    b.addEventListener("click", function () { set("motion", m.id); });
    segMotion.appendChild(b);
  });
  ACCENTS.forEach(function (a) {
    const b = document.createElement("button");
    b.className = "tp-sw";
    b.dataset.id = a.id;
    b.setAttribute("aria-label", a.id);
    b.innerHTML = '<span style="background:' + a.color + '"></span>';
    b.addEventListener("click", function () { set("accent", a.id); });
    swAccent.appendChild(b);
  });

  /* ---------- Apply + sync ---------- */
  function syncUI() {
    segTemp.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.id === state.temperament); });
    segDens.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.id === state.density); });
    segMotion.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.id === (state.motion || "full")); });
    swAccent.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.id === state.accent); });
    vTemp.textContent = cap(state.temperament);
    vDens.textContent = cap(state.density);
    vMotion.textContent = cap(state.motion || "full");
    vAccent.textContent = cap(state.accent);
  }

  function apply() {
    root.setAttribute("data-temperament", state.temperament);
    root.setAttribute("data-accent", state.accent);
    root.setAttribute("data-density", state.density);
    root.setAttribute("data-motion", state.motion || "full");
    syncUI();
    try { window.dispatchEvent(new CustomEvent("tweak:change", { detail: Object.assign({}, state) })); } catch (e) {}
  }

  function persist() {
    try { localStorage.setItem("kks-tweaks", JSON.stringify(state)); } catch (e) {}
    try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits: state }, "*"); } catch (e) {}
  }

  function set(key, val) {
    state[key] = val;
    apply();
    persist();
  }

  panel.querySelector("#tpReset").addEventListener("click", function () {
    state = Object.assign({}, defaults);
    apply();
    persist();
  });

  apply();

  /* ---------- Host protocol ---------- */
  window.addEventListener("message", function (e) {
    const t = e.data && e.data.type;
    if (t === "__activate_edit_mode") panel.classList.add("open");
    else if (t === "__deactivate_edit_mode") panel.classList.remove("open");
  });

  panel.querySelector("#tpClose").addEventListener("click", function () {
    panel.classList.remove("open");
    try { window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); } catch (e) {}
  });

  try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch (e) {}
})();
