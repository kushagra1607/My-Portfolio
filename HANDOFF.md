# Portfolio Handoff — Kushagra Kartikey Suman

**Single source of truth for this 3D portfolio.** Read this file end-to-end before changing anything. If you're an AI agent picking this up: this document tells you what's deployed, where it lives, what every file does, and how to ship changes safely.

---

## 0. TL;DR

- **Live URL:** https://kushagra1607.github.io/My-Portfolio/
- **Source repo:** https://github.com/kushagra1607/My-Portfolio
- **Deploy:** push to `main` → GitHub Actions workflow auto-deploys to GitHub Pages. No manual steps.
- **Owner:** Kushagra Kartikey Suman, B.Tech (Met. & Materials), IIT Patna
- **Stack:** vanilla HTML + CSS + JS, Three.js (vendored, ES module), GSAP + ScrollTrigger (vendored). **No build step. No framework. No package.json.**
- **To preview locally:** unzip the repo, `python -m http.server 8000` in the folder, open `http://localhost:8000`. (Opening `index.html` directly via `file://` will break — modules need an HTTP origin.)

---

## 1. Owner & contact

| | |
|---|---|
| Name | Kushagra Kartikey Suman |
| Education | B.Tech, Metallurgical & Materials Engineering, IIT Patna (2024–2028) |
| Roll No. | 2401MM17 |
| CGPA | 7.14 |
| Class XII | CBSE, 86.4% (2022) |
| Class X | CBSE, 91% (2020) |
| Location | Patna, India |
| Email | kartikeykushagra8@gmail.com |
| Phone | +91 95767 50084 |
| Research Internships | 1. Pressure-Assisted Flash Sintering (IIT Patna, Prof. Tamoghna Chakrabarti)<br>2. Online Research Intern (IIT Kanpur, Prof. Shikhar Krishn Jha) |
| GitHub | https://github.com/kushagra1607 |
| LinkedIn | https://www.linkedin.com/in/kushagra-kartikey-suman-640a323a5/ |

**Self-positioning** (used throughout the copy): "Builder who treats shipping as the real degree." Materials-science undergrad doing serious software/AI work in parallel.

---

## 2. All external links used by the site

Search-and-replace targets if any of these ever change.

| Where | URL |
|---|---|
| BountyDesk (live SaaS) | https://bountydesk.vercel.app |
| BountyDesk source | https://github.com/kushagra1607/bountydesk |
| BOF Steelmaking Simulator | https://bof-deploy-23nkn2sxqegacxtn8sm9u3.streamlit.app/ |
| BOF source | private (intentionally — protects ML model IP) |
| Campus One-Stop (live) | https://campuskart-iit-patna.netlify.app/ |
| What To Watch Next (live) | https://kushagra1607.github.io/what-to-watch-next/ |
| What To Watch Next source | https://github.com/kushagra1607/what-to-watch-next |
| Shorts Automation | no public link (private n8n flow) |
| Treasure Tap (Roblox Game 1) | https://www.roblox.com/share?code=d86bf942b6942545a563913c75b785be&type=ExperienceDetails&stamp=1788876576523 |
| Treasure Tap (Roblox Game 2) | https://www.roblox.com/share?code=d5e6cfe1a9e7144a99caad69b5850c01&type=ExperienceDetails&stamp=1788876586927 |
| Flash Sintering research | no public link (lab-internal, IIT Patna) |
| IIT Kanpur Research | Online research internship under Prof. Shikhar Krishn Jha |

---

## 3. Project catalog (the seven cards in `#work`)

Listed in the order they appear on the page. Two are `.featured` (full-width). Each card has `--cover-ink` (accent) and `--cover-line` (grid) CSS variables that drive its cover art.

### 01 · BountyDesk · `featured` · live · 2025–26
Founder, sole engineer. SaaS marketplace for fundable issue bounties. Real billing + auth wired end-to-end.
- Stack: Next.js 16, Supabase, Paddle, TypeScript, Vercel, Postgres RLS
- Cover ink: `#6d6bff` · glyph: **B**

### 02 · BOF Steelmaking Simulator · `featured` · live · 2025–26
*"Where my materials degree meets machine learning."* Interactive simulator for the Basic Oxygen Furnace — predicts endpoint melt chemistry and temperature from charge inputs. Pairs XGBoost (gradient-boosted trees) with an LSTM for the time-series blow. Live Streamlit app with real-time Plotly viz. **Repo is intentionally private (ML model IP).**
- Stack: Python, Streamlit, XGBoost, LSTM, Pandas, Plotly
- Cover ink: `#ff7a45` · glyph: **⬢**

### 03 · Shorts Automation · active · 2025–26
End-to-end pipeline that scripts, voices, renders, and publishes YouTube Shorts with no human in the loop.
- Stack: n8n, Gemini API, ElevenLabs, Replicate, Creatomate
- Cover ink: `#f7c668` · glyph: **▶**

### 04 · Treasure Tap · live · 2026
Roblox economy simulator with real monetization — server-validated purchases via ProcessReceipt, persistent DataStore-backed player state, codebase synced through Rojo. Includes live play links for Roblox experiences.
- Links: [Game 1](https://www.roblox.com/share?code=d86bf942b6942545a563913c75b785be&type=ExperienceDetails&stamp=1788876576523) and [Game 2](https://www.roblox.com/share?code=d5e6cfe1a9e7144a99caad69b5850c01&type=ExperienceDetails&stamp=1788876586927)
- Stack: Luau, Rojo 7.6, DataStore, ProcessReceipt
- Cover ink: `#b78cff` · glyph: **◆**

### 05 · What To Watch Next · live · Dec–Jan ’25/26
Zero-dependency movie recommender that runs entirely in the browser. Hybrid similarity engine: genre vectors + description bag-of-words.
- Stack: vanilla HTML5/CSS3/JS, GitHub Pages
- Cover ink: `#5aa6ff` · glyph: **★**

### 06 · Campus One-Stop · live · Apr 2024
One-stop web app for IIT Patna campus life. Next.js front end backed by Strapi headless CMS.
- Stack: Next.js, Strapi, Node.js, Tailwind
- Cover ink: `#36d399` · glyph: **⌂**

### 07 · Pressure-Assisted Flash Sintering · research · 2025–Now
Ongoing materials research under Prof. Tamoghna Chakrabarti, Prof. Devinder Yadav, and Prof. Mohan at IIT Patna on pressure-assisted flash sintering. Characterizing densification with XRD, SEM, ImageJ; data processing in Origin Pro. (Note: Also completed online research internship under Prof. Shikhar Krishn Jha at IIT Kanpur).
- Stack: Pressure-Assisted Flash Sintering, XRD (Highscore+), SEM (ImageJ), Origin Pro
- Cover ink: `#2ad6ff` · glyph: **⬡**

---

## 4. File map

```
My-Portfolio/
├── index.html              # All markup. Single page. All sections inline.
├── portfolio.css           # Design system + all component CSS.
├── app.js                  # Theme, nav, scroll-spy, GSAP reveals, counters,
│                           # custom cursor, magnetic els, 3D card tilt.
├── scene.js                # Three.js WebGL hero scene (ES module).
│                           # Crystal-lattice icosahedron + particle nebula.
├── image-slot.js           # Web component <image-slot> (legacy from design
│                           # handoff; still imported but the hero portrait
│                           # now uses a plain <img>).
├── vendor/                 # All third-party libs, vendored — NO CDN at runtime.
│   ├── three.module.js     # Three.js r161 (ES module build)
│   ├── gsap.min.js         # GSAP 3.12.5
│   └── ScrollTrigger.min.js
├── assets/
│   ├── portrait.jpg        # Hero portrait. Replace this file to swap photo.
│   └── README.md           # Photo guidance.
├── .github/workflows/
│   └── deploy.yml          # Auto-deploys to GitHub Pages on push to main.
├── HANDOFF.md              # ← this file
└── README.md               # (Legacy from Claude Design handoff; can ignore.)
```

Files NOT shipped to Pages but kept in repo for history: `project/`, `chats/`, `.claude/skills/`, `.claude/settings.local.json`. The workflow only copies the site files above into `_site/`.

---

## 5. Design system

All tokens live at the top of `portfolio.css` under `:root` (dark mode) and `[data-theme="light"]` (light mode). To rebrand, change tokens — not component rules.

### Colors (dark = primary)
- `--bg`: `#05060a` (page background)
- `--accent`: `#6d6bff` (primary action / hero gradient stop)
- `--accent-2`: `#b26bff` (secondary gradient stop)
- `--accent-3`: `#2ad6ff` (tertiary cyan accent)
- `--ok`: `#36d399` · `--warn`: `#f7c668` · `--info`: `#5aa6ff` · `--violet`: `#b78cff`
- Glass surfaces: `--glass`, `--glass-2`, `--glass-brd`, `--glass-brd-2`

### Typography
- Display: **Space Grotesk** (600/700)
- Body: **Hanken Grotesk** (400/450/500)
- Mono: **JetBrains Mono**
- All loaded from Google Fonts via `<link>` in `index.html`.

### Default theme
Dark is the default for first-time visitors (set in `app.js` — `root.setAttribute("data-theme", stored === "light" ? "light" : "dark")`). The toggle stores `kks-theme` in localStorage.

### The WebGL scene (scene.js)
- A central **icosahedron** (`coreGeo`, radius 2.05) with a wireframe **shell** (`shellGeo`, radius 2.5) and points at the shell vertices.
- A **particle nebula** of ~2200 points (~900 on coarse pointers) in a spherical shell radius 6–22.
- Reads `--accent`, `--accent-2`, `--accent-3` from CSS so it recolors with the theme/tokens automatically.
- **Crystal is offset left** (`group.position.x = -0.6`) and **scaled to 0.82** so it clears the right-side hero portrait at every width.
- Reacts to: mouse parallax, scroll (camera dolly + rotation), tab visibility (pauses).
- Bails gracefully → CSS gradient (`.bg-fallback`) on no-WebGL / `prefers-reduced-motion`.

### Hero portrait positioning
- Container: `.hero-portrait { justify-self: end; left: clamp(1rem, 3vw, 3rem); }` — kept small to never clip on narrow desktops (~1024px).
- Image: `<img>` with `object-fit: cover; object-position: center 22%;` (focuses slightly above center → keeps face well-framed in the 4:5 frame).
- Fallback: `onerror` swaps the broken image for the `<image-slot>` "Drop your photo" placeholder.

---

## 6. Deployment

### How it works today
1. Push any commit to `main`.
2. `.github/workflows/deploy.yml` runs on GitHub Actions:
   - Checks out the repo.
   - Copies site files (`index.html`, `portfolio.css`, `app.js`, `scene.js`, `image-slot.js`, `vendor/`, `assets/`) into `_site/`.
   - Uses `actions/configure-pages@v5` with `enablement: true`.
   - Uploads `_site/` as a Pages artifact and deploys.
3. ~60–90 seconds later, https://kushagra1607.github.io/My-Portfolio/ is updated.

### Pages settings (already configured)
- Repo Settings → Pages → **Source: GitHub Actions** (NOT "Deploy from a branch"). This was the one manual step on first deploy.

### If a deploy ever fails
- Open **Actions** tab → click the failed run → read the error.
- Most likely cause: GitHub API change to required permissions. Compare against the workflow file.
- The workflow is currently on Node.js 20 actions. **There is a pending one-line opt-in to Node.js 24** to silence the deprecation warning (env: `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: "true"`). Not urgent — Node 20 supported until Sept 2026.

### To re-deploy without a code change
Actions tab → "Deploy to GitHub Pages" → **Re-run all jobs**.

---

## 7. Common edits (for the next AI / future-Kushagra)

### Swap the hero photo
Replace `assets/portrait.jpg` with a new image of the same name (JPG, ideally portrait/4:5 aspect, head not extremely off-center). Commit + push → live in ~90 sec. To use PNG instead, change the `src` in `index.html` (search `portrait.jpg`).

### Change a link (email, LinkedIn, project URL, etc.)
Open `index.html`, search for the current URL/email, replace. There are usually 2 occurrences for each social link (hero + contact section).

### Add a new project card
1. In `index.html`, find the `<div class="proj-grid">` block in section `#work`.
2. Copy any existing `.proj-card` (or `.proj-card.featured` for full-width) and edit:
   - `--cover-ink` and `--cover-line` CSS vars on the article (gives it its accent color).
   - `PROJECT NN` in `.proj-index`.
   - `.glyph` (single character/symbol that sits in the cover).
   - `<h3>`, badge class (`live`/`active`/`ship`/`ongoing`), year, description.
   - `.proj-meta` (Role, Stack, Impact).
   - `.tags` (small tech badges).
   - `.proj-links` (optional Live demo / Source buttons).
3. Bump the "Seven things I built" headline + the "Products shipped" stat in the hero (`data-count="7"`).
4. Optionally add tech names to the `.marquee-track` (there are two duplicate `<span>` lists; add to both).

### Rebrand colors
Edit `--accent`, `--accent-2`, `--accent-3` in `portfolio.css` at the top. The WebGL scene reads these at startup, so it picks up the change automatically.

### Change the WebGL scene
All scene code is in `scene.js`. Key knobs at the top:
- `HERO_SCALE` (0.82) — overall crystal size.
- `group.position.x = -0.6` — horizontal offset.
- `COUNT` (~2200) — particle nebula density.
- `IcosahedronGeometry(2.05, 1)` and `(2.5, 2)` — core + shell.
Easy swaps: change `IcosahedronGeometry` → `OctahedronGeometry`, `TetrahedronGeometry`, `DodecahedronGeometry`, `TorusKnotGeometry`, etc.

### Update the resume content
There's no PDF resume baked in. The "Download Resume" button currently `mailto:`-s to Kushagra. If a PDF is added in the future:
1. Drop `resume.pdf` into `assets/`.
2. Change the two "Download Resume" buttons' `href` to `assets/resume.pdf` with `download` attr.

### Add Google Analytics / Plausible
Add the snippet to `<head>` of `index.html`, just before `</head>`. Don't include user-tracking on light-touch portfolio — Plausible is privacy-friendly and simpler.

### Add a custom domain
1. Buy a domain (Namecheap/Porkbun/etc.).
2. Repo Settings → Pages → **Custom domain** → enter your domain.
3. At your DNS provider, add a `CNAME` record pointing to `kushagra1607.github.io`.
4. Wait ~10 min, then check "Enforce HTTPS" once it goes green.

---

## 8. Known TODOs

- [ ] Add `env: FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: "true"` block to `.github/workflows/deploy.yml` to silence Node 20 deprecation warning. (Not urgent — Node 20 supported until Sept 2026. Commit `c208d9e` in local working copy already does this but was never pushed; either reapply or edit on GitHub UI.)
- [ ] Optional: add a real PDF resume to `assets/` and wire up the "Download Resume" button.
- [ ] Optional: case-study subpages for BountyDesk and BOF Simulator (`/case-studies/bountydesk.html`, etc.).
- [ ] Optional: analytics (Plausible recommended).

---

## 9. Instructions for the next AI

If a user is handing you this document and asking you to change something:

1. **Confirm the repo URL works** — clone it or pull the latest. The repo is the canonical source. Anything in this document might be slightly out of date if the user has pushed since.
2. **Make changes locally**, preview with `python -m http.server 8000` (not `file://`).
3. **Commit + push to `main`** — that's it. GitHub Actions auto-deploys.
4. **Don't** introduce a build step, framework, or package.json unless the user explicitly asks. The whole point of this site is no-build, no-CI complexity beyond the deploy workflow.
5. **Don't** break the WebGL bailout path — `scene.js` is designed to fail gracefully into the CSS gradient. Keep that intact.
6. **Don't** add inline credentials, API keys, or analytics tokens directly to source. If a key is needed, scope it and document it.
7. **Honor `prefers-reduced-motion`** — both `app.js` and `scene.js` already respect it. Keep that.
8. **Test responsive behavior at three widths:** 1440 (desktop hero), 1024 (the narrow desktop edge where the crystal/portrait clash was originally fixed), 390 (mobile). Especially the hero.

---

*Last updated: this file is committed alongside the code. Check `git log HANDOFF.md` for revision history.*
