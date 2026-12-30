# Tronix365 — Visual Direction, Design System & Implementation Plan

> **Status:** Phase 1 & 2 Complete (Repository Audit + Visual Direction & Design Tokens)  
> **Target Brand:** Tronix365 Engineering Labs (Pune, India — Founded 2017 by Mangesh Sanjay Adsule)  
> **Primary Objective:** Immersive, industrial-grade Careers & Engineering Homepage (`/`) + Application Experience (`/apply`), preserving `/internship`, `/e-commerse/`, and all payment/registration flows.

---

## 1. Repository & Architecture Audit

### Existing Stack
- **Frontend:** React 19.2, Vite 7.2, Tailwind CSS 3.4, React Router DOM 7.9, Axios 1.13, TypeScript 5.9 (mixed `.jsx`/`.ts` setup).
- **Backend:** Python 3.14, FastAPI, Uvicorn, SQLAlchemy, Pydantic, SQLite (`sql_app.db` local) / PostgreSQL (production).
- **Payments & Real-Time:** Razorpay & PayU integration, Server-Sent Events (`/api/seats/stream`) for live internship seat counts, automated email receipts.
- **Deployment / Routing:** Apache `.htaccess` + Netlify `_redirects` SPA fallback. Note: `.htaccess` explicitly keeps existing subdirectories like `/e-commerse/` untouched.

### Existing Routes & Target Route Map
| Route | Current State | Target State |
|---|---|---|
| `/` | `Tronix365Home.jsx` (generic dark-glow template) | **New Careers & Engineering Homepage** |
| `/internship` | `Home.jsx` (45-Day Embedded & IoT Internship) | **Preserved completely** |
| `/intership` | Not defined | **Redirect (`Navigate replace`) to `/internship`** |
| `/e-commerse/` | External/subdirectory store | **Preserved completely** |
| `/ecoomerse` | Not defined | **Alternate store route / redirect to `/e-commerse/`** |
| `/apply` | Not defined | **Dedicated Job & Internship Application Experience** |
| `/success`, `/failure` | `Success.jsx`, `Failure.jsx` | **Preserved completely** |

### Existing Brand & Visual Assets (`public/`)
- `Tronix3650final_circular.png`, `tronix365_logo.png`, `Tronix3650final.jpg`, `tronix365svg.svg` — Existing wordmark/emblem (`TRONIX` in black/white + `365` in electric violet-blue). Note: On dark `#0B1018` surfaces, the circular emblem or a crisp light-adapted SVG/wordmark lockup will be used with proper contrast.
- `innovation_lab.png` — Authentic dark-lit robotics & electronics lab scene (engineers soldering with a robotic arm on the bench).
- `hero-lab.png` — High-detail ESP32/Tronix365-01 PCB assembly render.

---

## 2. Brand & Visual Direction: *Industrial Laboratory Precision*

### Aesthetic Thesis
Tronix365 is not a consumer SaaS app—it is a working robotics, embedded systems, IoT, and 3D printing engineering laboratory. The interface should feel like **precision test equipment and an anodized aluminum workbench**: disciplined, high-contrast, asymmetric, and tactile.

### Anti-Patterns Explicitly Rejected
- No repetitive rounded SaaS cards with identical drop shadows.
- No decorative floating neon blobs (`animate-blob` blurs) or pulsing glow borders.
- No fabricated metrics, fake employee counts, or invented testimonials.
- No generic `ALL-CAPS` eyebrow spam or `→` appended to every button.
- No scroll-jacking or forced full-screen scroll traps.

---

## 3. Color System & Three-Layer Design Tokens

Reconciling the brief's industrial palette with the existing Tronix365 cyan/violet identity:

### Layer 1: Primitive Tokens
```css
:root {
  /* Surfaces (Anodized Graphite & Titanium) */
  --t365-graphite-950: #0B1018;   /* Primary canvas */
  --t365-graphite-900: #111924;   /* Recessed panel / rail */
  --t365-titanium-800: #182330;   /* Elevated surface */
  --t365-titanium-700: #223042;   /* Interactive hover surface */
  --t365-steel-600:    #2E4057;   /* Hairline structural borders */

  /* Accents */
  --t365-cyan-400:     #00D9F5;   /* Primary interaction & telemetry accent */
  --t365-cyan-500:     #00B8D4;   /* Hover / pressed cyan */
  --t365-orange-500:   #FF7438;   /* Signal highlight (openings, warnings, active indicators) */
  --t365-orange-600:   #E05A22;   /* Signal hover */

  /* Neutrals / Ink */
  --t365-ink-100:      #EAF2F8;   /* Primary text (~15.2:1 on #0B1018) */
  --t365-ink-400:      #91A4B7;   /* Secondary text (~6.8:1 on #0B1018) */
  --t365-ink-600:      #5C7085;   /* Muted technical captions */
}
```

### Layer 2: Semantic Tokens
```css
:root {
  --bg-canvas:          var(--t365-graphite-950);
  --bg-surface:         var(--t365-titanium-800);
  --bg-surface-subtle:  var(--t365-graphite-900);
  --border-structural:  rgba(145, 164, 183, 0.16);
  --border-active:      rgba(0, 217, 245, 0.45);

  --text-primary:       var(--t365-ink-100);
  --text-secondary:     var(--t365-ink-400);
  --text-muted:         var(--t365-ink-600);

  --accent-primary:     var(--t365-cyan-400);
  --accent-primary-ink: #06131A; /* >10:1 contrast on #00D9F5 */
  --accent-signal:      var(--t365-orange-500);
}
```

### Layer 3: Component Tokens
- **Primary Button:** `bg: var(--accent-primary)`, `color: var(--accent-primary-ink)`, `radius: 4px` (sharp chamfered industrial feel, not `rounded-full` pill), `focus-ring: 2px solid var(--t365-cyan-400) offset 3px`.
- **Secondary Button:** `bg: transparent`, `border: 1px solid var(--border-structural)`, `color: var(--text-primary)`, hover border `var(--accent-primary)`.
- **Technical Panel:** `bg: var(--bg-surface)`, `border: 1px solid var(--border-structural)`, `radius: 6px`, hairline corner ticks instead of heavy box-shadows.

---

## 4. Typography System

- **Display / Headings:** `Space Grotesk` (weights 500, 600, 700) — geometric, engineered character with tight tracking (`-0.025em` on H1/H2).
- **Body / UI:** `Inter` (weights 400, 500, 600) — neutral, legible at 15–18px (`line-height: 1.6`, max measure `65ch`).
- **Technical Labels / Specs / Telemetry:** `IBM Plex Mono` (weights 400, 500) — used strictly for coordinates, part codes, department tags, and form/status metadata (never decorative).

### Type Scale
| Token | Desktop | Mobile | Line Height | Font |
|---|---|---|---|---|
| `display-hero` | `clamp(2.5rem, 4.8vw, 4.25rem)` (40–68px) | `2.25rem` (36px) | `1.06` | Space Grotesk 700 |
| `heading-section` | `clamp(1.75rem, 3vw, 2.5rem)` (28–40px) | `1.625rem` (26px) | `1.15` | Space Grotesk 600 |
| `heading-sub` | `1.25rem` (20px) | `1.125rem` (18px) | `1.3` | Space Grotesk 600 |
| `body-lead` | `1.125rem` (18px) | `1rem` (16px) | `1.6` | Inter 400 |
| `body-base` | `1rem` (16px) | `0.9375rem` (15px) | `1.6` | Inter 400 |
| `mono-spec` | `0.75rem` (12px) | `0.75rem` (12px) | `1.4` | IBM Plex Mono 500 |

---

## 5. Two Hero Concepts & Recommendation

### Concept A: *Articulated 6-Axis Laboratory Arm ("The Bench")*
- **Composition:** Asymmetric 12-column split (5 cols left editorial copy + dual CTAs; 7 cols right interactive 3D viewport framed like a calibrated optical bench with subtle axis tick marks).
- **3D Subject:** A realistically proportioned 6-DOF desktop robotic arm with anodized titanium links, machined aluminum servo housings, exposed braided cable routing, cyan status LEDs on the wrist actuator, and a precision gripper poised over a dark matte PCB test fixture.
- **Interaction:** Subtle pointer-driven inverse-kinematics / wrist-look tracking + gentle idle breathing motion; clicking/tapping joint hotspots or dragging orbits the camera within constrained angles.
- **Fallback:** High-resolution static render/poster + CSS-rendered technical frame on mobile, `prefers-reduced-motion`, or non-WebGL devices.

### Concept B: *Exploded Tronix365 Embedded Controller & Sensor Array ("The Stack")*
- **Composition:** Full-bleed dark viewport with a centered-left headline and a diagonally angled multi-layer PCB assembly (ESP32 RF shield, copper traces, OLED header, stepper driver daughterboard) floating in exploded isometric view.
- **Interaction:** Subtle layer separation on hover/scroll-progress.
- **Limitation:** Visually closer to the existing `hero-lab.png` and feels more like a product showcase than a multidisciplinary robotics + mechanical + electronics + 3D printing careers studio.

### Recommendation: **Concept A — Articulated 6-Axis Laboratory Arm ("The Bench")**
1. **Multidisciplinary Identity:** A robotic arm on a PCB test fixture visually unifies *all* Tronix365 engineering tracks—mechanical design (links/bearings), robotics (kinematics), embedded systems (motor controllers), PCB/electronics (test fixture), and 3D printing (end-effector/housing).
2. **Careers Authenticity:** It looks like a real R&D workbench in Pune rather than a generic gadget ad, directly reinforcing *"Build the Future with Tronix365"*.
3. **Performance & Fallback:** Procedural Three.js geometry (instanced fasteners, lathe-turned servo collars, extruded links) keeps bundle size small without heavy external textures, and degrades cleanly to a crisp static poster on mobile or reduced-motion.

---

## 6. 3D Assets & WebGL Strategy

- **Primary Hero Asset:** Procedural 3D 6-Axis Robotic Arm + PCB Test Fixture built with Three.js (`threejs-scene` workflow, lazy-loaded via `React.lazy` + `Suspense`).
  - **Hierarchy:** `BasePedestal` → `TurretYaw` → `ShoulderPitch` → `UpperArmLink` → `ElbowPitch` → `ForearmLink` → `WristRoll` → `ParallelGripper` + `PCBTestFixture` on the baseplate.
  - **Materials:** Brushed anodized titanium (`#1E2B3A`, metalness 0.82, roughness 0.32), machined aluminum (`#9FB0C2`, metalness 0.9, roughness 0.22), matte solder-mask PCB (`#0C1C24`), copper pads, and emissive `#00D9F5` / `#FF7438` status indicators.
  - **Lighting:** Controlled 3-point studio rig (cool key light, subtle cyan rim light, warm `#FF7438` edge kick, soft contact shadow on the bench plane).
- **Performance Guardrails:**
  - Lazy-load Three.js chunk only on desktop viewports (`>= 1024px`) when `prefers-reduced-motion: no-preference` and WebGL2 is supported.
  - Cap DPR at `Math.min(window.devicePixelRatio, 2)`.
  - Provide a static high-resolution fallback poster (`/hero-lab.png` or rendered arm still) for mobile, reduced-motion, and WebGL-unavailable environments.

---

## 7. Homepage Composition (8 Intentional Sections)

1. **Top Navigation:** Minimal single-row bar — Tronix365 lockup, anchor links (`Capabilities`, `Workspaces`, `Careers`, `Internship`), `Shop` (`/e-commerse/`), and primary `Apply` (`/apply`) CTA.
2. **Hero ("Build the Future with Tronix365"):** Asymmetric 5/7 split with headline, concise R&D positioning, two CTAs (`Explore Open Roles` + `Apply Now`), and the 3D Robotic Arm Bench (or static poster fallback).
3. **Company Introduction & Engineering Capabilities:** Editorial 2-column split (large thesis statement on left; 4 disciplined capability rows on right: Robotics & Automation, Embedded Systems, Industrial IoT & Dataloggers, PCB Design & Prototyping).
4. **Engineering Workspaces (Asymmetric Bento / Lab Grid):** 4 distinct lab environments—Robotics Bench, Embedded & Firmware Lab, Electronics & Soldering Station (`/innovation_lab.png`), and 3D Printing & Mechanical Bay—using varied proportions (not 4 identical cards).
5. **Career Opportunities (Filterable Directory):** Department filter bar (`All`, `Engineering`, `Hardware & Prototyping`, `Commercial`, `Internship`) + structured role list supporting:
   - R&D Engineer, Robotics Engineer, Embedded Systems Engineer, PCB Design Engineer, Electronics & Soldering Technician, 3D Printing Technician, Mechanical Design Engineer, Sales Executive, Marketing Executive, Engineering Intern.
   - Clear status distinction: only verified open roles marked `Open`; unconfirmed roles marked `Talent Pipeline / Expression of Interest` with direct link to `/apply?role=...`.
6. **Working at Tronix365:** Grounded in verified company facts (founded 2017, Pune campus lab near Sinhgad College Campus, end-to-end concept-to-deployment R&D culture, hands-on hardware ownership).
7. **45-Day Embedded & IoT Internship Spotlight:** Dedicated band bridging careers and training, highlighting Arduino/ESP32/PCB/Robotics hands-on curriculum with a direct CTA to `/internship`.
8. **Application CTA & Professional Footer:** Final engineering recruitment callout (`/apply`) + structured footer with working navigation, `/e-commerse/` shop link, verified Pune address, email (`admin@tronix365.in`), and phone (`+91 88301 53805`).

---

## 8. Interaction, Accessibility & Mobile Layout

- **Motion:** Restrained opacity/translate reveals (`<= 300ms`, `ease-out`) on initial load only; zero scroll-hijacking; all animations disabled when `prefers-reduced-motion: reduce` is active.
- **Accessibility:** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), visible `2px` `#00D9F5` keyboard focus rings, `4.5:1+` text contrast, `44x44px` minimum touch targets.
- **Mobile Layout (`375px` – `767px`):**
  - Single-column vertical flow with `16px`–`20px` horizontal padding.
  - Hero displays headline, CTAs, and static lab visual immediately above the fold (no heavy WebGL download on mobile).
  - Department filters wrap cleanly or scroll horizontally with visible focus states.
  - Application form uses single-column full-width inputs with clear inline validation.

---

## 9. Concise Implementation Plan

- **Phase 3 — Design Tokens & Hero Asset:**
  - Add `Space Grotesk` and `IBM Plex Mono` fonts in `index.html`, define Tronix365 tokens in `src/index.css` & `tailwind.config.js`.
  - Build `src/components/RoboticArmCanvas.jsx` (lazy-loaded Three.js 6-axis robotic arm + PCB test fixture) with static fallback.
- **Phase 4 — Careers Homepage & Data:**
  - Create `src/data/jobs.js` with structured role definitions, departments, skills, and verified status flags.
  - Redesign `src/pages/Tronix365Home.jsx` with the 8-section industrial layout, department-filtered careers directory, and updated header/footer navigation.
- **Phase 5 — Applications (`/apply`) & Backend Integration:**
  - Build `src/pages/Apply.jsx` with role pre-selection (`?role=...`), client validation, resume upload (PDF/DOCX, size/type checks), and privacy notice.
  - Add FastAPI `applications` model, schema, and `POST /api/applications` endpoint in `backend/app/` with server-side validation, safe filename sanitization, and local disk storage (outside public web root).
- **Phase 6 — Route Preservation & Aliases:**
  - Add `/intership` → `/internship` redirect, `/apply` route, and `/ecoomerse` → `/e-commerse/` handling in `src/App.jsx` and `RouteTracker.jsx`.
- **Phase 7 & 8 — Verification & Build:**
  - Run `npm run build` (`tsc && vite build`), backend pytest/smoke checks, and verify desktop (`1440px`) and mobile (`375px`) layouts in browser.
