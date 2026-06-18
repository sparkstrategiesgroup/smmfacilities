# Merchants Asset Dictionary — Design Brainstorm

## Context
An interactive digital asset dictionary/termbase for Merchants Building Maintenance. The tool catalogs CVPA (Core Values + Purpose Activation) assets and templates across two verticals: Commercial Cleaning and IFM. Each entry includes asset name, description, size, usage guidelines, and Dropbox download links.

**Brand Colors**: Foundry Navy (#142547), Theodore Green (#254d1a), Clean Canvas White (#edeee4)
**Typography**: Guton (primary), Neokurat (accent)
**Core Values**: Camaraderie, Elevate, Ownership

---

<response>
<text>

## Idea 1: "Industrial Catalog" — Swiss Typographic / Corporate Modernism

**Design Movement**: Inspired by Swiss International Style meets modern SaaS product design. Think of a high-end product catalog crossed with a design system documentation site.

**Core Principles**:
1. Information density with clarity — every pixel serves a purpose
2. Typographic hierarchy drives navigation — bold type contrasts with whisper-light metadata
3. Systematic grid with intentional asymmetry — left-heavy layouts with generous right margins
4. Color as wayfinding — Navy for structure, Green for interaction, White for breathing room

**Color Philosophy**: Foundry Navy (#142547) dominates as the authority color — used for headers, sidebar, and key structural elements. Theodore Green (#254d1a) is reserved exclusively for interactive elements (links, buttons, hover states) to create a clear action vocabulary. Clean Canvas White (#edeee4) provides the warm, paper-like background that softens the corporate feel.

**Layout Paradigm**: A persistent left sidebar navigation (collapsible) with a main content area that uses a card-based masonry layout. The sidebar acts as the "index" of the dictionary, while the main area presents asset cards in a staggered grid. A sticky top bar contains search and filter controls.

**Signature Elements**:
1. Oversized asset type labels that bleed off-edge, reminiscent of architectural blueprints
2. Thin horizontal rule dividers with small green diamond markers at intersections
3. Asset preview thumbnails with a subtle paper-fold corner effect

**Interaction Philosophy**: Precise, mechanical interactions — cards slide into view on scroll, filters snap with a satisfying toggle, and hover states reveal metadata with a clean slide-up panel. No bouncy animations; everything feels engineered.

**Animation**: Staggered fade-in on card load (50ms delay between cards). Sidebar items have a left-border grow animation on hover. Filter chips have a crisp scale(1.02) on hover with 150ms ease. Modal overlays slide in from the right like a drawer.

**Typography System**: DM Sans for body text (clean, geometric, highly readable). Space Grotesk for headings and display text (modern, slightly technical feel). Monospace (JetBrains Mono) for metadata like file sizes and dimensions.

</text>
<probability>0.07</probability>
</response>

---

<response>
<text>

## Idea 2: "The Vault" — Dark Editorial / Reference Library

**Design Movement**: Inspired by luxury editorial design and archival reference systems. Think of a high-end brand portal crossed with a museum catalog — dark, authoritative, and immersive.

**Core Principles**:
1. Dark-first interface — Navy as the dominant canvas, creating an immersive vault-like experience
2. Content as specimen — each asset is presented like a curated artifact with generous spacing
3. Vertical rhythm and editorial flow — content scrolls like a magazine, not a spreadsheet
4. Restrained color — Green appears only as a luminous accent against the dark backdrop

**Color Philosophy**: Foundry Navy (#142547) becomes the primary background, creating depth and gravitas. Clean Canvas White (#edeee4) is used for all text and card surfaces, creating stark contrast. Theodore Green (#254d1a) is used sparingly — only for active states, badges, and the occasional accent line — making it feel precious and intentional.

**Layout Paradigm**: Full-width, single-column editorial layout with a floating command palette (⌘K) for search. Assets are presented in large, full-width cards that stack vertically. A horizontal tab bar at the top filters by category/vertical. The layout breathes — 40% of the viewport is intentional whitespace.

**Signature Elements**:
1. A glowing green dot indicator next to each asset name, pulsing subtly to suggest "live" availability
2. Large serif numerals as section markers (01, 02, 03...) in a watermark style behind content
3. Thin white border frames around asset preview areas with rounded corners and subtle inner shadow

**Interaction Philosophy**: Slow, deliberate, and luxurious. Hover reveals are gradual (300ms). Cards expand in-place rather than opening modals. The command palette feels like opening a vault — a slight blur on the background with a centered search field.

**Animation**: Smooth scroll-triggered reveals with opacity + translateY(20px) at 400ms ease-out. Tab transitions use a crossfade. The command palette drops in from above with a subtle scale animation. Asset cards have a gentle parallax effect on scroll.

**Typography System**: Playfair Display for large section titles (editorial gravitas). Inter for body text and metadata (neutral, highly legible). A custom letter-spacing treatment on category labels (2px tracking, uppercase) for a refined look.

</text>
<probability>0.05</probability>
</response>

---

<response>
<text>

## Idea 3: "Field Guide" — Utilitarian / Bauhaus-Inspired Tool

**Design Movement**: Bauhaus utility meets modern design system documentation. Think of a well-organized field guide or technical manual — functional, clear, and satisfying to use. Inspired by tools like Linear, Notion, and Stripe's documentation.

**Core Principles**:
1. Function dictates form — the interface is a tool first, a brand expression second
2. Dense but navigable — information-rich without feeling cluttered
3. Modular components — every element is a self-contained unit that works at any scale
4. Two-tone simplicity — Navy and White do the heavy lifting; Green punctuates

**Color Philosophy**: Clean Canvas White (#edeee4) as the primary surface, keeping things light and workable. Foundry Navy (#142547) for text hierarchy and the top navigation bar — it grounds the interface. Theodore Green (#254d1a) is the action color — buttons, links, tags, and status indicators. A subtle warm gray (#d4d5cc) derived from the canvas white serves as borders and dividers.

**Layout Paradigm**: A top navigation bar with category tabs, followed by a two-panel layout: a narrow left column showing a filterable table of contents / asset list, and a wide right column showing the selected asset's full detail view. Think of it like a documentation site where you browse the index on the left and read details on the right. On mobile, it collapses to a single column with a slide-out index.

**Signature Elements**:
1. Color-coded vertical bars on the left edge of each asset card — green for CVPA assets, navy for templates
2. A compact "specs table" within each asset detail view, styled like a technical data sheet
3. Breadcrumb trail at the top that shows the current filter path (e.g., All > Commercial Cleaning > Proposal Templates)

**Interaction Philosophy**: Snappy and utilitarian. Clicks feel instant. Keyboard navigation is first-class (arrow keys to browse, Enter to select, Escape to go back). Filters apply immediately without "Apply" buttons. The interface rewards power users.

**Animation**: Minimal but purposeful. List items have a 100ms fade-in on filter change. The detail panel transitions with a quick slide (200ms). Hover states use a subtle background-color shift (not scale or shadow). Focus rings are visible and styled in green.

**Typography System**: IBM Plex Sans for everything — body, headings, metadata. Different weights (400, 500, 600, 700) create hierarchy without needing multiple typefaces. Tabular numbers for file sizes and dimensions. Uppercase + letter-spacing for category labels.

</text>
<probability>0.08</probability>
</response>

---

## Selected Approach: Idea 3 — "Field Guide" (Utilitarian / Bauhaus-Inspired Tool)

This approach best serves the primary use case: a client reference tool that needs to be functional, scannable, and easy to navigate. The two-panel layout with filterable index mirrors how people naturally browse dictionaries and reference materials. The utilitarian design philosophy ensures the assets themselves are the focus, while the Merchants branding provides identity without overwhelming the tool's purpose.
