Taste Skill is the open-source "anti-slop" skill set for AI coding agents. The default skill is installed as design-taste-frontend, and it reads the brief, infers a design language and tunes three dials (variance, motion, density). Install it with this command so your agent has the rules loaded: 
github

bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"



Use the design-taste-frontend (Taste Skill) skill for ALL visual and frontend decisions on this portfolio. My other prompt defines the content and structure from my resume; this prompt defines only how it looks, feels and moves. Do not rewrite, invent or reorder my resume content. Style it.

## Dials
DESIGN_VARIANCE: 7   (confident, asymmetric layouts; no centered-stack template)
MOTION_INTENSITY: 6  (purposeful scroll and hover motion, never decorative noise)
VISUAL_DENSITY: 3    (generous whitespace, one idea per viewport)

## Design direction
A modern editorial portfolio for a developer/designer who cares about craft. It should feel like a well-set magazine page with software precision: quiet, sharp, a little surprising. Not a SaaS landing page, not a template.

- Palette: near-black (#0B0B0C) and warm off-white (#F4F1EA) as the base, with ONE accent used sparingly (e.g. acid lime #C6F432 or burnt orange #FF5A1F). Support light and dark themes through CSS variables, with a manual toggle and prefers-color-scheme respected.
- Typography: a distinctive display face (e.g. Instrument Serif, Fraunces or Cabinet Grotesk) paired with a clean body sans (Geist or Satoshi) and a mono (Geist Mono or JetBrains Mono) for metadata, dates and tags. Do NOT use Inter, Roboto or Arial. Use a fluid type scale with clamp(). Hero name set very large with tight tracking.
- Layout: 12-col grid with deliberate asymmetry, oversized section numerals (01 / 02 / 03), thin hairline dividers, and sticky side labels. Vary section layouts so no two consecutive sections share a structure.
- Spacing: a consistent 4/8px rhythm, with generous vertical padding between sections.

## Sections (use my resume data from the content prompt)
1. Hero: oversized name and role, one-line positioning, subtle animated element (e.g. variable-font weight shift on hover or a quiet marquee of skills), clear CTA to work and contact.
2. Selected work: large project rows or cards with hover-reveal previews, project number, year, stack tags in mono. Whole row is a link. Cursor-aware hover state.
3. Experience: minimal timeline or ledger-style table (company, role, dates in mono); sticky heading with progressive reveal on scroll.
4. Skills: grouped typographic list or tag cloud, not progress bars or percentage meters.
5. About: short, human, with one strong portrait treatment (grayscale to color on hover, or an offset frame).
6. Contact: huge typographic email link, copy-to-clipboard micro-interaction, social links, and a quiet footer.

## Motion
- Use Framer Motion or GSAP + ScrollTrigger (match the stack in my content prompt).
- Staggered text and line reveals on load, section reveals on scroll (translateY 16-24px, opacity, ease-out, 500-700ms), magnetic or underline-slide hover on links, smooth anchor scrolling.
- Animate only transform and opacity. No layout-shifting animation.
- Honor prefers-reduced-motion by disabling non-essential motion.

## Anti-slop rules (strictly avoid)
- Purple-to-blue gradients, glassmorphism everywhere, neon glows, heavy drop shadows
- Identical 3-card feature grids, centered hero + two buttons template
- Emoji as icons, stock-looking gradients blobs, "Welcome to my portfolio" copy
- Default Tailwind blue, default rounded-xl on everything, generic lucide icon spam
- Fake testimonials, fake stats, lorem ipsum, placeholder images that look broken

## Quality bar
- Fully responsive (mobile-first, tested at 375 / 768 / 1280 / 1920)
- WCAG AA contrast, visible focus states, semantic HTML, proper alt text, keyboard-navigable
- Lighthouse 90+ on performance; optimize and lazy-load images, use font-display: swap, self-host fonts
- Distinct hover, focus and active states on every interactive element
- Add subtle details: custom text selection color, styled scrollbar, a tasteful 404

## Process
1. Briefly state the design language you inferred and the tokens you chose (colors, type scale, spacing, motion easing) before coding.
2. Build the design tokens first (CSS variables / Tailwind config), then components, then pages.
3. Keep design discipline: do not drift into a generic template while implementing. Preserve the layout logic and rhythm you defined.
4. At the end, list the 3 biggest design decisions you made and why.