# Portfolio V2 — Minimalist Redesign Spec

**Branch:** `V2` (keep `main` untouched until ready to merge)  
**Primary Positioning:** **Product Designer & UI/UX Designer** *(lead with product thinking, interaction craft, visual hierarchy, and user empathy — do not foreground engineering/frontend buzzwords)*  
**Reference Direction:** Inspired by the calm whitespace, editorial typography contrast, minimal navigation, and personal warmth of `serenacrq.com` — **100% original layout and interactions (do NOT copy its draggable card stack or drag-to-browse pill deck).**

---

## 1. Visual & Aesthetic Guardrails

- **Minimalist & Calm:** Generous breathing room, crisp typographic hierarchy, muted neutral surface palette with subtle warm/cool natural light accents, and deliberate restraint in chrome and borders.
- **Typography:** Pair an editorial serif display font (`clamp` scale for hero/section statements) with a crisp geometric/humanist sans (`Manrope` / `Inter` / system sans) for UI labels and copy.
- **Tactile Micro-Interactions:** Subtle sound feedback via `StudioContext` (`triggerSound('tick' | 'pop')`), spring physics (`framer-motion` already installed), and lightweight interactive UI proofs—never noisy or gimmicky.
- **Exclusions (Hard Rules):**
  - **NO** draggable card deck/stack copied from `serenacrq.com`.
  - **NO** Figma "X-Ray / redline spec inspect" overlay mode.

---

## 2. Site Information Architecture & Navigation

Keep top navigation minimal (`Nav.jsx` / `Layout.jsx`):
- `Home` (`/`)
- `Work` (`/projects`)
- `About & Hobbies` (`/about`)
- `Contact` (`/contact`)

Preserve all existing detailed routes and case study pages:
- `src/pages/Session.jsx` (`/projects/session`)
- `src/pages/PathParcel.jsx` (`/projects/pathparcel`)
- `src/pages/Contact.jsx` (`/contact`)
- `src/pages/Privacy.jsx` (`/privacy`)

---

## 3. Homepage (`/`) Section Flow

### A. Quiet Editorial Hero
- Concise, confident Product & UI/UX Designer positioning:
  - Headline: Clear editorial statement focused on designing calm, intuitive digital products.
  - Sub-copy: Short 1–2 lines explaining approach (clarity over clutter, grounded user flows, thoughtful details).
  - Minimal actions: **`View Selected Work`** & **`Get in Touch`**.
- Clean atmospheric backdrop / subtle natural light accent with zero visual noise.

### B. Signature Section: **"Three Things I Care About"**
Instead of static cards or a copied draggable deck, combine the **Precision 3-Detent Elevation Rail** with the **Live UI Proof Switcher**:
- **Left / Top Control — Precision 3-Detent Elevation Rail (`01` — `02` — `03`):**
  - Clean horizontal (or vertical on desktop split) chapter scrubber with smooth spring detent snapping (`framer-motion`), tick sound feedback, and a subtle animated monochrome **topographic elevation line** that shifts gently with each selected principle (quietly echoing trekking/story chapters).
- **Right / Main Stage — Principle + Live Interactive Proof (`Before -> After`):**
  - Each detent pairs concise UX copy with a **real mini UI micro-prototype** visitors can click/toggle right inline:
    1. **01 · Clarity Under Pressure** — Interactive toggle turning an overcrowded modal/option list into one clean, calm primary decision.
    2. **02 · Honest Micro-Feedback** — Clickable state button demonstrating clear loading → confirmed/undo status feedback instead of ambiguous dead clicks.
    3. **03 · Guided Focus (Progressive Disclosure)** — Interactive range/step control showing how revealing options only when needed cuts visual noise.

### C. Selected Work (`FeaturedWork.jsx` / `/projects`)
- Clean, spacious presentation of **`Session`** (Mobile Research Tool — *0 -> 1 Concept, UX Research & Product Design*) and **`PathParcel`** linking directly into their existing full case studies.
- Clean role, year, concise outcome/problem statement, and crisp preview frame with subtle hover elevation.

### D. Compact **"Off-Screen"** Teaser (`Home.jsx`)
- A restrained, warm preview strip bridging design taste and life outside screens (**Trekking** + **Story-Mode Gaming**) with a clean link to explore the full shelf on `/about`.

### E. Calm Connect Footer (`Footer.jsx`)
- Focused CTA, email/social links, clean copyright.

---

## 4. About & Hobbies (`/about`) — "Off-Screen"

Bring personality to life without clutter:

### A. Story & UX Background
- Crisp narrative introducing Prathmesh as a **Product & UI/UX Designer** — how observing real human habits (and stepping away onto trails or into crafted narrative worlds) shapes calm, intuitive interfaces.
- Clean **Experience / Recognition / Focus Areas** timeline (`Product Strategy`, `User Research`, `Interaction Design`, `Design Systems`, `Prototyping`).

### B. Hobby 01: **Trekking & Trail Log**
- Monochrome fine-line **topographic contour background motif**.
- Clean framed cards/polaroid-minimal layout for treks and summits with concise metadata pills (`Trail / Peak`, `Elevation`, `Highlights`) + real/curated mountain photos.

### C. Hobby 02: **Story-Mode Game Library**
- Curated shelf/selector featuring narrative-driven games (**Ghost of Tsushima**, **The Last of Us**, plus additional favorites like *Red Dead Redemption 2*, *God of War*, *Uncharted*, etc.).
- Clicking or selecting a game reveals a clean card pairing personal notes with a **Product / UX Lesson I Love**:
  - **Ghost of Tsushima** → *Invisible Navigation ("Guiding Wind")*: replacing intrusive HUD arrows with environmental cues that preserve immersion.
  - **The Last of Us** → *Tactile Grounding & Pacing*: diegetic backpack crafting and deliberate feedback loops that make tension legible without cluttered menus.

---

## 5. Responsive & Verification Checklist

- Mobile (`<= 768px`) and Tablet (`<= 1024px`) breakpoints:
  - Elevation Rail converts cleanly into accessible full-width segmented pills (`01` | `02` | `03`) above the interactive mini-prototype card.
  - Game shelf and trail cards stack cleanly or use touch-friendly tab switching with zero horizontal overflow.
- Maintain existing **`StudioContext`** audio/cursor polish and **`AnimatePresence`** route transitions.
- Before finishing any implementation PR on `V2`, verify:
  - `npm run build` (`vite build`) passes with `0` errors.
  - `npm run lint` (`oxlint`) passes with `0` errors and no new warnings.
