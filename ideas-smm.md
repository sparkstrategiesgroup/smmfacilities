# SMM Facilities Asset Dictionary — Design Brainstorm

## Three Stylistic Approaches

### 1. Command Center
**Very Brief Intro:** A military-grade operations dashboard with a dark interface, sharp data hierarchy, and red accent pulsing through critical actions. Communicates authority, protection, and operational readiness.
**Probability:** 0.04

### 2. Blueprint Vault
**Very Brief Intro:** Inspired by architectural blueprints and technical specifications — white background with navy structural lines, monospaced data, and a grid-based system that feels like a controlled-access document vault.
**Probability:** 0.07

### 3. Tactical Ledger
**Very Brief Intro:** A structured, high-contrast reference system inspired by military field manuals and industrial spec sheets. Deep navy dominates with red energy markers for status and emphasis. Feels like opening a classified operations binder.
**Probability:** 0.03

---

## Selected Approach: Command Center

### Design Movement
Dark-mode industrial dashboard — inspired by mission control interfaces, Bloomberg terminals, and military command systems. Function-first with deliberate moments of visual intensity.

### Core Principles
1. **Authority through darkness** — Deep navy (#0E1E42) as the dominant surface communicates control and seriousness
2. **Red as signal** — Red Energy (#AE143C) is never decorative; it marks actions, status changes, and critical paths
3. **Data density with clarity** — Information-rich panels that remain scannable through strict typographic hierarchy
4. **Structured containment** — Every element lives within defined boundaries (cards, panels, dividers)

### Color Philosophy
- **Deep Blue (#0E1E42)** dominates 70% of surfaces — it IS the brand, it IS the environment
- **Iron (#282828)** for elevated cards and panels sitting above the navy base
- **Smoke (#E3E3E3)** for primary text on dark surfaces — never pure white (too harsh)
- **Red Energy (#AE143C)** reserved exclusively for: active states, CTAs, status indicators, and category markers
- **White (#FFFFFF)** only for headings and high-emphasis moments

### Layout Paradigm
Full-width command dashboard with a persistent left sidebar for navigation/filtering and a main content area that shifts between grid view (asset cards) and detail view (single asset expanded). No centered layouts — everything anchored to edges and structural lines.

### Signature Elements
1. **Status bar indicators** — Thin red lines that pulse or glow subtly on hover, marking active/selected states
2. **Monospaced metadata** — File sizes, dimensions, and technical specs rendered in monospace to feel like system readouts
3. **Section dividers with labels** — Horizontal rules with small caps category labels inline, like classified document sections

### Interaction Philosophy
Interactions feel like operating a secure system — clicks produce immediate, precise feedback. Hover states reveal additional data layers. Transitions are fast (150ms) and directional (slide-in from the relevant edge). No bouncy or playful animations.

### Animation
- **Panel transitions:** 150ms ease-out slide from left/right depending on navigation direction
- **Card hover:** Subtle 2px upward shift with a faint red glow on the left border
- **Detail expansion:** Content fades in at 200ms with a slight scale from 0.98 to 1.0
- **Loading states:** A thin red progress bar at the top of the viewport (like YouTube)
- **Tab switches:** Instant with a 100ms underline slide animation

### Typography System
- **Headlines:** Teko SemiBold — bold, condensed, industrial. Used for page titles, section headers, asset names.
- **Body/Data:** Montserrat Medium/Regular — clean, readable, professional. Used for descriptions, metadata, table content.
- **System/Specs:** JetBrains Mono or IBM Plex Mono — for file sizes, dimensions, technical specifications.
- **Hierarchy:** Teko 36px (page title) → Teko 24px (section) → Montserrat 16px (body) → Montserrat 14px (meta) → Mono 13px (specs)

### Brand Essence
**One-line positioning:** SMM Facilities' operational command center for brand assets — built for the team that protects environments clients depend on.
**Personality adjectives:** Authoritative, Precise, Relentless.

### Brand Voice
Headlines and CTAs sound like operational directives — short, declarative, no fluff.
- Example headline: "Asset Deployed. Standards Held."
- Example CTA: "Access File" / "View Specifications"
Ban: "Welcome to," "Get started," "Explore our," "Click here"

### Wordmark & Logo
Use the existing SMM Facilities geometric mark (the angular building/shield symbol in navy and red). Display at a commanding size in the sidebar header — the mark alone, no wordmark needed in the nav since the full name appears in the page title area.

### Signature Brand Color
**Red Energy (#AE143C)** — the unmistakable operational accent that cuts through the deep navy environment. It signals action, importance, and the brand's core value of Protection.
