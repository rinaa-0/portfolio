---
name: Clear Horizon Portfolio
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#3f4850'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#707881'
  outline-variant: '#bfc7d2'
  surface-tint: '#006398'
  primary: '#006194'
  on-primary: '#ffffff'
  primary-container: '#007bb9'
  on-primary-container: '#fdfcff'
  inverse-primary: '#93ccff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#006947'
  on-tertiary: '#ffffff'
  tertiary-container: '#00855b'
  on-tertiary-container: '#f5fff6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cce5ff'
  primary-fixed-dim: '#93ccff'
  on-primary-fixed: '#001d31'
  on-primary-fixed-variant: '#004b73'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-section:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-section-sub:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: 0.02em
  headline-card:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  headline-detail-topic:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-tag:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-nav:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
This design system provides a focused, clean, and highly legible mobile-first portfolio experience tailored for recruiters and hiring managers. It elevates standard wireframes into an exceptionally polished digital presentation that communicates professional integrity, technical diligence, and thoughtful visual curation.

The aesthetic philosophy centers on **Minimalism with Precision Structure**. By contrasting crisp, pure white cards against a soft, subtle slate background, content is presented with optimal breathing room. A signature accent vertical bar anchors section headers, providing immediate structural recognition as the reviewer scrolls through Works, About, Skills, and Contact forms. The emotional tone is deliberate: transparent, calm, and unmistakably competent.

## Colors
The palette balances institutional calm with vibrant precision accents. 

- **Primary (`#0284C7`)**: Used for the headline accent indicator bars, focal links, step progress highlights, and interactive states. Delivers clarity and trust.
- **Secondary (`#0D9488`)**: A deep emerald tone for secondary badges, tags, and categorical distinctions in development and design scopes.
- **Tertiary (`#10B981`)**: Utilized for positive status cues, active states, and sub-accents.
- **Surface & Foundation**:
  - Main Canvas Background: `#F8FAFC` (Slate 50) for a glare-free, pristine viewport.
  - Component Surfaces: `#FFFFFF` (Pure White) to separate project artifacts, skill nodes, and inputs.
  - Border and Separation Lines: `#E2E8F0` (Slate 200).
- **Text & Content Hierarchy**:
  - Primary Text: `#0F172A` (Slate 900) for headers and core descriptive narratives.
  - Secondary Text: `#64748B` (Slate 500) for Japanese subheadings, metadata captions, and helper annotations.
  - Form & Tag Text: `#334155` (Slate 700).

## Typography
Typography ensures rapid scanning by hiring managers reviewing multiple candidate portfolios. The scale couples the clean geometric precision of Inter with a fallback to `"Noto Sans JP"` for native Japanese text.

- **Section Headers**: Structured as an English title in bold weight (`headline-section`), accompanied by a lighter Japanese description (`headline-section-sub`) aligned baseline or horizontally adjacent.
- **Section Accent Bar**: Each section headline is prefaced by a solid vertical line of `3px` width in `#0284C7`, extending full height alongside the headline block.
- **Readability**: Body copy uses high line-height ratios (1.6 to 1.7) to allow effortless parsing of project context, challenges, and implementation details on handheld devices.

## Layout & Spacing
Designed from the phone display upwards, this design system accommodates one vertical thumb-driven flow without horizontal clutter.

- **Mobile Viewport Grid**: 1-column primary stack with `1.25rem` (20px) outer edge margins, ensuring consistent edge clearance.
- **Section Cadence**: Section-to-section gaps are standardized at `space-xl` (40px) or `3.5rem` to avoid visual fatigue and logically segment portfolio milestones.
- **Micro Spacing**: Card interior padding uses `space-lg` (24px) for prominent content and `space-md` (16px) for compact skill nodes.
- **Carousel / Horizontal Scroll**: For the mobile Works showcase, cards fit 85vw with an adjacent 16px peek to invite swiping while preserving full card legibility.

## Elevation & Depth
Depth is handled with soft atmospheric realism rather than harsh outlines, establishing a clean, light-weight look.

- **Surface Level 0 (Base Canvas)**: Flat `#F8FAFC`.
- **Surface Level 1 (Cards & Modules)**: Solid `#FFFFFF` elevated with a multi-layered soft drop shadow:
  `box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06), 0 8px 10px -6px rgba(15, 23, 42, 0.04);`
- **Surface Level 2 (Floating Action & Overlays)**: Back-to-top floating button and sticky bars utilize:
  `box-shadow: 0 12px 28px -4px rgba(15, 23, 42, 0.12), 0 4px 6px -2px rgba(15, 23, 42, 0.04);`
- **Dividers**: Detail lists and form sections rely on low-contrast hairline dividers (`1px solid #E2E8F0`), maintaining separation without visual noise.

## Shapes
A unified roundedness level provides a modern, friendly, yet professional character throughout all interactive surfaces.

- **Standard Cards**: Use `rounded-2xl` (16px) to house imagery, case study summaries, and contact modules.
- **Buttons**: Secondary and CTA buttons feature `0.75rem` (12px) to match the card geometry.
- **Tags & Badges**: Small chips and category labels use `rounded-md` (6px) or full pill format (`rounded-full`) for status indicators.
- **Round Functional Elements**: Step indicators in the contact sequence and the back-to-top trigger are perfect circles (`rounded-full`).

## Components

### Section Header with Accent Bar
- **Construction**: A Flexbox row consisting of an accent vertical bar (`width: 3.5px`, `background: #0284C7`, `border-radius: 2px`) followed by the English primary label (`Inter SemiBold 24px`) and a Japanese sub-label (`#64748B 14px`).
- **Margin**: Bottom margin of `1.25rem` before content introduction.

### Work Cards
- **Container**: White background, `rounded-2xl`, soft drop shadow, overflow hidden.
- **Image Aspect Ratio**: 16:10 or 4:3 with light slate skeleton placeholder background (`#E2E8F0`).
- **Content Area**: Title in `#0F172A` (18px SemiBold), category badges nested below, summary text in `#64748B` (14px).

### Category Chips & Badges
- **Style**: Filled with subtle background (`#F1F5F9`), text in `#475569`, `padding: 4px 10px`, `font-size: 11px`, `font-weight: 600`.
- **Active Filter**: Background `#0284C7`, text `#FFFFFF`.

### Buttons
- **Primary CTA ("VIEW MORE" / "送信する")**:
  - Background: Linear gradient or solid `#0F172A` (or accent `#0284C7` for submit actions).
  - Height: `48px` minimum touch target, full-width or centered block, `rounded-xl`.
  - Typography: `14px`, Medium/SemiBold, letter-spaced (`0.05em`).
- **Secondary / Back Button**:
  - Background: `#E2E8F0`, Text: `#334155`, active hover `#CBD5E1`.

### Skill Modules
- **Layout**: Grid of compact cards with subtle border (`1px solid #E2E8F0`) and white surface.
- **Leading Indicator**: Circular icon container (`36px`) tinted with subtle `#E0F2FE` containing an icon or monogram tinted `#0284C7`.
- **Text**: Skill title in 14px SemiBold, experience/proficiency notes in 12px muted gray.

### Form Inputs & Step Indicators
- **Step Indicator**: Three horizontal nodes joined by a connector line (`#CBD5E1`). Active circle is `#0284C7` with white numbering; inactive circles are `#E2E8F0` with `#64748B` numbering.
- **Input Fields**: Height `46px`, background `#FFFFFF`, border `1.5px solid #E2E8F0`, rounded `8px`, focus outline ring `2px solid #0284C7`.
- **Field Badges**: `必須` (Required) rendered in `#EF4444` pill or light `#FEE2E2` fill with `#B91C1C` text; `任意` (Optional) in `#F1F5F9` with `#64748B` text.

### Floating Back-to-Top
- Circular button (`48px x 48px`), background `#475569` or `#0F172A`, text/icon `#FFFFFF`, positioned bottom right at `20px` clearance.