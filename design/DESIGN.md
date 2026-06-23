---
name: Neuro-Cinematic Luxury
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffb95f'
  on-tertiary: '#472a00'
  tertiary-container: '#130800'
  on-tertiary-container: '#aa6c00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 44px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.15em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  section-gap: 160px
  container-max: 1440px
  gutter: 32px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system is engineered to evoke a sense of deep intellectual prestige and clinical warmth. It targets an audience seeking sophisticated mental health insights and cutting-edge neuroscience. 

The aesthetic is a hybrid of **Minimalism** and **Glassmorphism**, characterized by expansive "dark mode" canvases that allow high-contrast typography and glowing neural accents to command attention. The emotional response is one of calm authority, mystery, and eventual clarity. Visual quality is paramount, utilizing ultra-wide tracking, generous negative space, and deliberate focal points to create an immersive, editorial-led experience akin to high-end digital galleries.

## Colors
The palette is rooted in a "Void" aesthetic, using a deep charcoal black (#0a0a0a) as the primary canvas to minimize eye strain and maximize the impact of accents. 

**Emerald Green (#10b981)** represents neural pathways, growth, and clinical precision. Use this for active states, data visualizations, and primary action highlights.
**Golden Glow (#f59e0b)** represents the "healing" aspect of psychology. Use this sparingly for soft background gradients (blobs) or subtle hovers to provide warmth against the dark background.
**Neutrals** are strictly white or high-purity greys to maintain the high-contrast, premium feel. Surfaces should use a slightly lifted grey (#171717) for subtle layering.

## Typography
Typography is the primary vehicle for storytelling in this design system. We utilize a high-contrast hierarchy to guide the user through complex scientific narratives.

- **Headlines:** Set in **Plus Jakarta Sans**, these are large, bold, and tightly tracked to create a modern, authoritative impact. 
- **Body Text:** Set in **Inter**, chosen for its extreme legibility in low-light environments. Line lengths should be strictly capped at 65-75 characters to ensure a comfortable reading experience.
- **Labels/Utility:** Set in **Geist**, leveraging its technical, developer-centric precision for micro-copy, tags, and data points, usually in uppercase with wide tracking to denote scientific categorization.

## Layout & Spacing
The design system employs a **Fixed Grid** with luxury proportions. The default desktop layout is a 12-column grid with wide 32px gutters.

- **The "Breath" Philosophy:** We use aggressive vertical spacing (up to 160px between sections) to separate distinct psychological concepts.
- **Asymmetric Balance:** Align secondary text blocks to the center 6 columns or offset them to the right to create an editorial, Awwwards-style flow.
- **Mobile Reflow:** On mobile, margins reduce to 24px and vertical gaps compress to 80px. Typography scales aggressively to maintain the "Display" feel without overflowing the viewport.

## Elevation & Depth
Depth is created through **Glassmorphism** and light-source simulation rather than traditional shadows.

1.  **The Base Layer:** Pure #0a0a0a.
2.  **The Glass Layer:** Used for cards and navigation bars. Use a background blur of 20px-40px with a 1px border of `rgba(255,255,255,0.1)`. This creates the "clinical" glass feel.
3.  **Neural Glows:** Use large, soft radial gradients of Emerald or Gold at low opacity (5-10%) behind content blocks to suggest activity and life within the interface.
4.  **Shadows:** When necessary, use only very large, ultra-diffuse ambient shadows: `0 30px 60px rgba(0,0,0,0.5)`.

## Shapes
The shape language is modern and refined. A `roundedness` of **2** (0.5rem base) provides a sophisticated softness that bridges the gap between clinical rigidity and human warmth.

- **Primary Containers:** Use `rounded-xl` (1.5rem) for main content cards to emphasize a friendly, protective space.
- **Buttons & Interactive Elements:** Use `rounded-lg` (1rem) to create a distinct interactive signature.
- **Neural Accents:** Small decorative dots or icons should be perfectly circular to represent neurons or atoms.

## Components
- **Buttons:** Primary buttons use a solid Emerald Green fill with white Geist-font labels. Secondary buttons use the "Glass" style: transparent background, 1px border, and a subtle backdrop blur.
- **Neural Chips:** Small, pill-shaped tags used for categorizing brain regions or psychological states. They should have a dark green background with emerald text.
- **Glass Cards:** High-luxury containers with a 1px top-down gradient border (White to Transparent) and a heavy 40px backdrop blur.
- **Input Fields:** Minimalist lines only. Underline inputs with an Emerald highlight on focus. Use Inter for input text.
- **Progressive Disclosure Lists:** Use thin grey dividers (rgba(255,255,255,0.05)). Upon hovering a list item, trigger a subtle golden glow background transition.
- **Narrative Scroll Triggers:** As the user scrolls, components should fade in with a slight vertical slide (20px) to enhance the cinematic storytelling effect.