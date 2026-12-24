# LAZAIN BLEU --- Design System

> A clean, editorial storefront for a Gen Z Lightroom preset pack.
> Product photography leads; concise typography, warm neutrals, and
> quiet controls keep the experience effortless.

**Theme:** light\
**Product:** LAZAIN BLEU --- LR PRESET PACK\
**Primary message:** Your Feed Deserves Better.\
**Primary conversion:** Get Your Presets --- \$9\
**Design direction:** Apple-inspired, not an Apple replica. Minimal,
image-led, modern, creator-focused.

This document is the source of truth for visual and interaction
decisions across desktop, tablet, and mobile. Build one coherent system:
preserve the same hierarchy, tokens, components, and interaction rules
at every breakpoint. Reflow layouts intentionally rather than shrinking
desktop compositions.

------------------------------------------------------------------------

## Design Principles

1.  **Photography is the product.** Use strong before/after examples and
    preset previews as the main visual proof.
2.  **Quiet interface, clear action.** Keep navigation, labels, and
    controls restrained. Make the purchase CTA unmistakable.
3.  **Editorial, not dashboard-like.** Use open space, large image
    compositions, and a small number of purposeful surfaces.
4.  **Warm minimalism.** Prefer warm off-white over clinical white, with
    muted blue-gray as a subtle accent.
5.  **Mobile is a first-class layout.** Recompose sections for narrow
    screens; do not simply scale desktop down.
6.  **Honest product communication.** State compatibility, file formats,
    delivery, and usage clearly. Never imply features that are not
    included.

## Tokens --- Colors

  ----------------------------------------------------------------------------------
  Name              Value             Token                        Role
  ----------------- ----------------- ---------------------------- -----------------
  Canvas            `#F7F6F3`         `--color-canvas`             Main page
                                                                   background; warm,
                                                                   low-contrast base

  Surface           `#FFFFFF`         `--color-surface`            Image frames,
                                                                   menus, FAQ rows,
                                                                   and elevated
                                                                   content surfaces

  Surface Soft      `#F0EFEB`         `--color-surface-soft`       Alternate section
                                                                   backgrounds and
                                                                   quiet feature
                                                                   areas

  Ink               `#171717`         `--color-ink`                Headlines,
                                                                   primary text,
                                                                   icons, and
                                                                   primary buttons

  Body              `#454545`         `--color-body`               Paragraphs and
                                                                   explanatory copy

  Muted             `#777777`         `--color-muted`              Captions,
                                                                   metadata, labels,
                                                                   and secondary
                                                                   navigation

  Hairline          `#E5E3DE`         `--color-hairline`           Dividers,
                                                                   borders, and
                                                                   subtle outlines

  Accent Blue       `#A8B8C2`         `--color-accent-blue`        Restrained visual
                                                                   accent, selected
                                                                   states, and small
                                                                   details

  Accent Blue Deep  `#718895`         `--color-accent-blue-deep`   Accent text/icons
                                                                   when contrast is
                                                                   required

  Button Ink        `#111111`         `--color-button-ink`         Primary CTA
                                                                   background

  Button Text       `#FFFFFF`         `--color-button-text`        Text and icons on
                                                                   primary CTA

  Success           `#287A52`         `--color-success`            Confirmed
                                                                   checkout or
                                                                   download status
                                                                   only

  Error             `#B42318`         `--color-error`              Validation and
                                                                   payment errors
  ----------------------------------------------------------------------------------

### Color Rules

-   Keep approximately 80--90% of the interface within Canvas, Surface,
    Surface Soft, Ink, and Body.
-   Use Accent Blue sparingly. The photography should provide most of
    the page's color.
-   Primary CTA is black, not blue. Do not introduce a second competing
    conversion color.
-   Use muted text only for supporting information; essential product
    details must remain readable.
-   Maintain WCAG AA contrast for body text and interactive controls.

## Tokens --- Typography

### Display --- `--font-display`

Use **Geist**, with `Inter` as the fallback. Use for hero headlines,
section headings, and short product statements. Tight tracking gives the
page a confident editorial feel without becoming overly bold.

-   **Fallback:** Inter, Helvetica Neue, Arial, sans-serif
-   **Weights:** 400, 500, 600
-   **Role:** Hero, section titles, preset names, final CTA headline

### Text --- `--font-text`

Use **Geist**, with system sans-serif fallbacks. Keep body copy neutral,
compact, and easy to scan.

-   **Fallback:** Inter, Helvetica Neue, Arial, sans-serif
-   **Weights:** 400, 500, 600
-   **Role:** Navigation, body copy, buttons, captions, labels, FAQ, and
    metadata

### Type Scale

  -------------------------------------------------------------------------------------------
  Role             Weight    Desktop     Mobile  Line Height   Tracking Token
  ------------ ---------- ---------- ---------- ------------ ---------- ---------------------
  Hero display        600       64px       42px   0.98--1.04   -0.055em `--text-hero`

  Section             600       40px       30px         1.05    -0.04em `--text-section`
  display                                                               

  Card title          500       20px       18px          1.2   -0.025em `--text-card-title`

  Body large          400       18px       16px          1.5   -0.015em `--text-body-lg`

  Body                400       16px       15px         1.55    -0.01em `--text-body`

  Body small          400       14px       13px         1.45          0 `--text-body-sm`

  Navigation          500       13px       14px          1.2    -0.01em `--text-nav`

  Eyebrow             600       11px       10px          1.3     0.14em `--text-eyebrow`

  Button              600       13px       13px            1          0 `--text-button`

  Caption             400       12px       11px         1.35     0.01em `--text-caption`
  -------------------------------------------------------------------------------------------

### Typography Rules

-   Hero headline should wrap into 2--3 deliberate lines on desktop and
    2--4 lines on mobile.
-   Limit paragraph width to 52--60 characters for comfortable reading.
-   Use sentence case. Avoid all-caps except short eyebrow labels.
-   Do not use ultra-light weights for important text.
-   Avoid oversized body copy or decorative serif fonts; the brand voice
    is modern and direct.

## Tokens --- Spacing & Layout

**Base unit:** 4px\
**Density:** comfortable / editorial

### Spacing Scale

  Name     Value Token
  ------ ------- --------------
  1          4px `--space-1`
  2          8px `--space-2`
  3         12px `--space-3`
  4         16px `--space-4`
  5         20px `--space-5`
  6         24px `--space-6`
  8         32px `--space-8`
  10        40px `--space-10`
  12        48px `--space-12`
  14        56px `--space-14`
  16        64px `--space-16`
  20        80px `--space-20`
  24        96px `--space-24`
  30       120px `--space-30`

### Layout Grid

  Property                   Desktop     Tablet   Mobile
  -------------------------- ----------- -------- ----------
  Content max width          1240px      100%     100%
  Side gutter                48px        32px     20px
  Grid columns               12          8        4
  Grid gap                   24px        20px     16px
  Section vertical padding   88--104px   72px     56--64px
  Header height              72px        68px     64px

-   Center the page content with `max-width: 1240px`.
-   Use a consistent horizontal gutter at each breakpoint.
-   Hero and editorial sections may use asymmetrical columns, but align
    their edges to the same content grid.
-   Avoid arbitrary section widths and inconsistent left edges.
-   Use full-bleed imagery only when it has a clear editorial purpose.

### Breakpoints

  -----------------------------------------------------------------------
  Name                    Range                   Layout behavior
  ----------------------- ----------------------- -----------------------
  Small mobile            320--374px              Single column; compact
                                                  type and gutters

  Mobile                  375--767px              Single-column
                                                  composition; horizontal
                                                  preset rail

  Tablet                  768--1023px             Two-column layouts
                                                  where space allows

  Desktop                 1024--1439px            Full navigation;
                                                  editorial two-column
                                                  hero

  Wide desktop            1440px+                 Keep content capped at
                                                  1240px; increase outer
                                                  whitespace
  -----------------------------------------------------------------------

## Tokens --- Shapes & Elevation

### Border Radius

  Element                   Value
  ----------------------- -------
  Small controls              8px
  Inputs                     12px
  Image thumbnails           12px
  Image frames               18px
  Content cards              18px
  Large editorial media      22px
  Primary buttons           999px
  Badges                    999px

### Borders

-   Standard divider: `1px solid #E5E3DE`.
-   Card borders are optional; prefer a clear surface contrast over
    visible outlines.
-   Never use heavy dark borders around cards or image frames.

### Shadows

  -------------------------------------------------------------------------------------
  Name                    Value                                 Token
  ----------------------- ------------------------------------- -----------------------
  Soft popover            `0 8px 28px rgba(23, 23, 23, 0.08)`   `--shadow-popover`

  Sticky CTA              `0 4px 20px rgba(23, 23, 23, 0.10)`   `--shadow-sticky`
  -------------------------------------------------------------------------------------

-   Default cards and image frames are shadowless.
-   Use shadows only for overlays, dropdowns, and sticky mobile purchase
    controls.
-   Avoid layered, dramatic, or colored shadows.

## Components

### Header / Navigation

**Role:** Brand identity and section navigation.

-   Desktop: 72px height; logo left, anchor links centered/right,
    purchase CTA at far right.
-   Mobile: 64px height; logo left and menu button right. Cart icon is
    optional only if a real cart exists.
-   Header background: Canvas with subtle bottom hairline or a lightly
    blurred translucent surface when sticky.
-   Logo: text wordmark `LAZAIN BLEU`, 13px/600, tracking `0.04em`.
-   Desktop links: 13px/500, muted until hover/focus.
-   Mobile menu opens as a simple full-width sheet or compact dropdown;
    links have at least 44px touch height.
-   Do not add a complex mega-menu for a single-product landing page.

### Primary CTA --- Get Your Presets

**Role:** Main conversion action.

-   Label: `Get Your Presets — $9`.
-   Background: Button Ink; text: Button Text.
-   Height: 46px desktop, 48px mobile.
-   Horizontal padding: 22--26px.
-   Radius: 999px.
-   Font: 13px/600.
-   Include a small right arrow only if it does not crowd the label.
-   Hover: slightly lift or reduce opacity; transition 160--220ms.
-   Focus: visible 2px Accent Blue Deep outline with 3px offset.
-   Press: scale to `0.98`.
-   On mobile, use full-width CTA in the hero and a sticky bottom CTA
    after the hero has left the viewport.
-   CTA must lead to a real checkout route or provider URL. Never render
    a dead button.

### Secondary CTA

**Role:** Low-emphasis navigation to preset details.

-   Transparent background.
-   1px Hairline border.
-   Ink text.
-   Height: 40px.
-   Radius: 999px.
-   Use labels such as `Explore Presets` or `See How It Works`.
-   Never style it with the same visual weight as the primary purchase
    CTA.

### Hero Section

**Role:** Explain the value proposition and create immediate visual
interest.

-   Eyebrow: `LR PRESET PACK`.
-   Headline: `Your Feed Deserves Better.`
-   Supporting copy:
    `Give your photos that clean, effortless aesthetic everyone's saving. Get the perfect tones, colours, and vibes in just one click.`
-   Hero CTA: `Get Your Presets — $9`.
-   Benefits: `5 Premium Presets`, `Lightroom Mobile & Desktop`,
    `Instant Download`, `Easy to Use`.
-   Desktop: 5/7 or 6/6 split. Copy on the left; large editorial photo
    composition on the right.
-   Tablet: keep two columns only when each column remains comfortably
    readable; otherwise stack.
-   Mobile: eyebrow, headline, copy, CTA, benefits, then hero image. Do
    not squeeze copy beside the image.
-   Keep hero copy width around 480--540px on desktop.
-   The first screen should communicate product, outcome, price, and
    purchase action without requiring scrolling.

### Hero Image Composition

**Role:** Show the aesthetic result, not an abstract product mockup.

-   Use real lifestyle/travel photography with consistent grading.
-   Prefer a single strong hero photograph or a controlled 2--3 image
    collage.
-   Avoid decorative floating cards if they compete with the subject.
-   Image ratio: 4:5 or 5:4 depending on crop; use 16:10 only for wide
    editorial frames.
-   Desktop frame radius: 18--22px; mobile: 16px.
-   Use `object-fit: cover` and define focal positions for each image.
-   Never stretch, distort, or use low-resolution images.

### Benefit Row

**Role:** Fast reassurance about product contents.

-   Four benefits with small monochrome line icons.
-   Desktop: one horizontal row below hero copy.
-   Mobile: 2×2 grid, or four compact columns only if labels remain
    readable.
-   Icon size: 18--20px.
-   Label: 12--13px, medium weight.
-   Keep icon and label spacing consistent.
-   Do not use colorful icon backgrounds or large feature tiles.

### Before / After Comparison

**Role:** Demonstrate the value of the presets.

-   Section eyebrow: `BEFORE / AFTER`.
-   Heading: `One Click. Better Photos.`
-   Supporting line: `See the difference. Instantly.`
-   Desktop: text block beside a wide comparison image.
-   Mobile: heading and supporting copy first, comparison media below.
-   Use an accessible draggable comparison handle with keyboard support
    and visible focus.
-   Handle must be large enough to operate on touch screens (minimum
    44px target).
-   Provide a non-interactive side-by-side fallback when JavaScript is
    unavailable.
-   Label both states clearly: `Before` and `After`.
-   Do not fake the comparison with unrelated photos; both sides must
    use the same source image.

### Preset Gallery

**Role:** Make all five presets tangible and easy to compare.

-   Section eyebrow: `THE LR PRESET PACK`.
-   Heading: `5 Carefully Crafted Presets`.
-   Supporting copy:
    `For your everyday photos, travel shots, lifestyle content, and Instagram feed.`
-   Five cards with image, number, and preset name.
-   Suggested naming is provisional until final preset names are
    confirmed:
    1.  Clean Film
    2.  Soft Vibe
    3.  Moody Blue
    4.  Golden Hour
    5.  Minimal Tone
-   Desktop: five equal cards in one row at wide widths; use 3+2 or a
    horizontal rail at narrower widths.
-   Mobile: horizontal swipe rail with partial next-card visibility to
    signal scrollability.
-   Each card uses a 4:5 image, 12--16px radius, and a subtle bottom
    text overlay only when legibility requires it.
-   Keep card heights and image ratios consistent.
-   Do not put long descriptions inside image cards.

### What's Included

**Role:** Clarify the purchase contents.

-   Heading: `Everything You Need.`
-   Items: `5 Premium Presets`, `Lightroom Mobile & Desktop`,
    `Instant Download`, `Easy to Use`.
-   Desktop: four evenly spaced columns with small icons and concise
    labels.
-   Mobile: 2×2 grid.
-   Use transparent layout, not four oversized dashboard cards.
-   Only claim formats and compatibility that are actually delivered.

### How It Works

**Role:** Remove friction and explain delivery.

-   Heading: `Get Started in 3 Simple Steps.`
-   Step 01: `Purchase` --- Complete your checkout securely.
-   Step 02: `Download` --- Get your presets instantly via email.
-   Step 03: `Edit & Enjoy` --- Apply the presets and transform your
    feed.
-   Desktop: three columns with step number, icon, title, and one-line
    description.
-   Mobile: vertical sequence with a thin connecting line or simple
    stacked rows.
-   Use consistent step number and icon alignment.
-   Confirm that automated email delivery is implemented before
    promising instant email delivery.

### FAQ

**Role:** Resolve buying objections without clutter.

-   Use a simple accordion with one question per row.
-   Questions should cover: Lightroom compatibility, mobile
    installation, desktop installation, file formats, delivery, and
    refund policy.
-   Use 1px Hairline separators.
-   Question text: 15--16px/500; answer: 14--15px/400.
-   Allow one or multiple items open; choose one behavior and keep it
    consistent.
-   Use semantic buttons with `aria-expanded` and `aria-controls`.
-   Do not invent a refund policy or technical compatibility claims.
    Confirm these with the product owner.

### Final CTA

**Role:** Repeat the purchase decision after product proof.

-   Headline: `One Click. Better Photos.`
-   Supporting copy: short reminder of what is included.
-   Price: `$9`.
-   CTA: `Get Your Presets — $9`.
-   Use a wide muted lifestyle image or a clean Surface Soft panel.
-   Keep text and button high contrast.
-   Avoid urgency claims, countdown timers, or fake scarcity.

### Footer

**Role:** Trust, support, and legal navigation.

-   Wordmark and short product descriptor.
-   Links: Contact, FAQ, Terms, Privacy, Refund Policy (only if these
    pages exist).
-   Copyright line.
-   Use muted text and a simple divider.
-   Do not add social icons unless the destination accounts are active.

### Mobile Sticky Purchase Bar

**Role:** Keep purchase action accessible on small screens.

-   Fixed to viewport bottom only after the hero CTA scrolls out of
    view.
-   Surface: Surface with top hairline and `--shadow-sticky`.
-   Show product name or `LR Preset Pack`, price `$9`, and compact
    primary CTA.
-   Respect safe-area inset:
    `padding-bottom: max(12px, env(safe-area-inset-bottom))`.
-   Keep the bar from covering FAQ controls or footer content; add
    matching bottom page padding.
-   Hide while checkout is open.
-   Do not show both a full-width sticky bar and another overlapping
    floating CTA.

## Interaction & Motion

### Motion Tokens

  Interaction                  Duration Easing
  -------------------------- ---------- ----------------------------------
  Hover / focus transition        160ms `ease-out`
  Button press                    120ms `ease-out`
  Accordion                       220ms `ease-in-out`
  Section reveal                  400ms `cubic-bezier(0.22, 1, 0.36, 1)`
  Mobile menu                     220ms `ease-out`

### Rules

-   Motion should clarify state, not decorate the page.
-   Use subtle opacity and 8--16px translate for reveal animations.
-   Avoid parallax, constant motion, excessive stagger, and
    scroll-jacking.
-   Respect `prefers-reduced-motion: reduce`; remove non-essential
    movement.
-   Every interactive element needs hover, focus-visible, active, and
    disabled states where applicable.
-   Use semantic links for navigation and buttons for actions.

## Responsive Behavior

### Desktop --- 1024px and above

-   Full navigation visible.
-   Hero uses two-column editorial layout.
-   Before/After is a wide media stage.
-   Preset gallery uses five columns when card width remains at least
    160px.
-   Benefit and process rows use horizontal alignment.
-   Content remains capped at 1240px.

### Tablet --- 768px to 1023px

-   Reduce side gutters to 32px.
-   Header may simplify but should not switch to mobile menu until
    necessary.
-   Hero may remain two-column at 900px+; stack below that if copy
    becomes cramped.
-   Preset gallery uses 2--3 columns or a horizontal rail.
-   Reduce section spacing without compressing content.

### Mobile --- 320px to 767px

-   20px side gutters, 56--64px section spacing.
-   Single-column hero; image follows CTA and benefit row.
-   Full-width primary CTA.
-   Benefits in 2×2 grid.
-   Before/After stacked.
-   Presets in horizontal swipe rail.
-   What's Included in 2×2 grid.
-   How It Works vertical.
-   FAQ full width.
-   Sticky purchase bar appears after hero CTA leaves view.
-   Minimum interactive target: 44×44px.
-   Prevent horizontal overflow; only the preset rail and explicitly
    horizontal media controls may scroll horizontally.

## Accessibility & Quality

-   Use semantic landmarks: `header`, `nav`, `main`, `section`, and
    `footer`.
-   Maintain logical heading order: one H1, then H2 section headings,
    then H3 card/FAQ titles.
-   Provide meaningful alt text for product imagery; decorative images
    use empty alt text.
-   All controls must be keyboard accessible with visible focus states.
-   Do not communicate state using color alone.
-   Ensure text contrast meets WCAG AA.
-   Provide labels for icon-only buttons.
-   Avoid autoplay audio and respect reduced-motion settings.
-   Test at 320px, 375px, 390px, 768px, 1024px, 1280px, and 1440px
    widths.
-   Verify no clipping, overlapping sticky elements, unreadable labels,
    or accidental horizontal page scrolling.

## Imagery Direction

**Mood:** clean travel editorial, effortless lifestyle, natural light,
subtle film character.

-   Subjects: coastal towns, architecture, everyday lifestyle,
    portraits, cafés, travel details, flowers, and open landscapes.
-   Palette: muted blues, warm whites, soft beige, natural greens,
    gentle shadows.
-   Editing: consistent tonal treatment across all gallery assets.
-   Composition: simple subject, natural light, generous negative space,
    realistic skin tones.
-   Use authentic before/after pairs from the actual presets.
-   Keep image quality high and use responsive image sizes, modern
    formats, and lazy loading below the fold.
-   Avoid: neon colors, oversaturated edits, generic 3D illustrations,
    unrelated stock imagery, heavy gradients, and fake UI screenshots.

## Content & Brand Voice

-   Tone: direct, modern, confident, creator-friendly.
-   Prefer: aesthetic, clean, effortless, tones, colours, feed, preset,
    creator-ready.
-   Avoid: exaggerated luxury language, poetic claims, aggressive sales
    copy, and unsupported promises.
-   Keep paragraphs short and scannable.
-   Keep the selected hero headline unchanged unless product positioning
    is intentionally revised.

## Do's and Don'ts

### Do

-   Use Canvas as the default page background and Surface for purposeful
    content surfaces.
-   Keep the visual hierarchy consistent: eyebrow → headline → short
    copy → CTA.
-   Let photography occupy meaningful space.
-   Repeat the same CTA label and price across the page.
-   Use the same image ratio and radius for all preset cards.
-   Keep section edges aligned to the same content grid.
-   Make mobile layouts intentionally stacked and touch-friendly.
-   Use real product assets and accurate compatibility information.

### Don't

-   Do not add gradients as a default styling device.
-   Do not use more than one accent color.
-   Do not turn every section into a bordered card.
-   Do not add large shadows to ordinary content.
-   Do not mix multiple font families without a clear role.
-   Do not use tiny text for benefits or legal-critical information.
-   Do not hide important product details inside hover-only
    interactions.
-   Do not use fake reviews, fake scarcity, fabricated testimonials, or
    unsupported guarantees.
-   Do not make the mobile layout a compressed desktop layout.

## Quick Start

### CSS Custom Properties

``` css
:root {
  /* Colors */
  --color-canvas: #f7f6f3;
  --color-surface: #ffffff;
  --color-surface-soft: #f0efeb;
  --color-ink: #171717;
  --color-body: #454545;
  --color-muted: #777777;
  --color-hairline: #e5e3de;
  --color-accent-blue: #a8b8c2;
  --color-accent-blue-deep: #718895;
  --color-button-ink: #111111;
  --color-button-text: #ffffff;
  --color-success: #287a52;
  --color-error: #b42318;

  /* Typography */
  --font-display: 'Geist', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  --font-text: 'Geist', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;

  --text-hero-desktop: 64px;
  --text-hero-mobile: 42px;
  --text-section-desktop: 40px;
  --text-section-mobile: 30px;
  --text-card-title: 20px;
  --text-body-lg: 18px;
  --text-body: 16px;
  --text-body-sm: 14px;
  --text-nav: 13px;
  --text-eyebrow: 11px;
  --text-button: 13px;
  --text-caption: 12px;

  /* Spacing */
  --space-unit: 4px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-30: 120px;

  /* Layout */
  --content-max: 1240px;
  --gutter-desktop: 48px;
  --gutter-tablet: 32px;
  --gutter-mobile: 20px;
  --section-space-desktop: 96px;
  --section-space-tablet: 72px;
  --section-space-mobile: 60px;

  /* Radius */
  --radius-control: 8px;
  --radius-input: 12px;
  --radius-image: 18px;
  --radius-card: 18px;
  --radius-media: 22px;
  --radius-pill: 999px;

  /* Elevation */
  --shadow-popover: 0 8px 28px rgba(23, 23, 23, 0.08);
  --shadow-sticky: 0 4px 20px rgba(23, 23, 23, 0.10);

  /* Motion */
  --duration-fast: 120ms;
  --duration-normal: 180ms;
  --duration-slow: 400ms;
  --ease-standard: ease-out;
}
```

### Tailwind CSS Guidance

Map the design tokens to Tailwind theme variables rather than
introducing arbitrary values throughout components. Keep responsive
variants explicit and reusable. Prefer shared component classes for
buttons, section containers, typography roles, image frames, and cards.

``` css
@import "tailwindcss";

@theme {
  --color-canvas: #f7f6f3;
  --color-surface: #ffffff;
  --color-surface-soft: #f0efeb;
  --color-ink: #171717;
  --color-body: #454545;
  --color-muted: #777777;
  --color-hairline: #e5e3de;
  --color-accent-blue: #a8b8c2;
  --color-accent-blue-deep: #718895;
  --color-button-ink: #111111;
  --color-button-text: #ffffff;

  --font-display: "Geist", "Inter", "Helvetica Neue", Arial, sans-serif;
  --font-text: "Geist", "Inter", "Helvetica Neue", Arial, sans-serif;

  --radius-image: 18px;
  --radius-card: 18px;
  --radius-media: 22px;
  --radius-pill: 999px;

  --shadow-popover: 0 8px 28px rgb(23 23 23 / 8%);
  --shadow-sticky: 0 4px 20px rgb(23 23 23 / 10%);
}
```

## Agent Prompt Guide

When implementing LAZAIN BLEU, follow these non-negotiable rules:

-   Treat this file as the single source of truth for colors,
    typography, spacing, radii, components, and responsive behavior.
-   Build reusable components for Header, PrimaryCTA, BenefitRow,
    BeforeAfter, PresetCard, PresetGallery, IncludedGrid, Steps,
    FAQAccordion, FinalCTA, Footer, and MobileStickyCTA.
-   Use the exact copy and price supplied by the product owner. Do not
    invent product features, file formats, testimonials, policies, or
    checkout behavior.
-   Use the same five preset names and imagery consistently across
    desktop and mobile.
-   Make the Before/After component accessible and functional, not a
    static decorative mock.
-   Keep all purchase CTAs connected to the same configured checkout
    destination.
-   Implement the mobile sticky CTA without covering page content or
    checkout controls.
-   Test all listed breakpoints and fix overflow before considering the
    page complete.
-   Prefer simple, composable components over premature abstraction or
    unnecessary backend infrastructure.
-   If a design decision is not specified here, choose the simplest
    option that preserves the visual principles above.

## Similar Brand References

-   **Apple:** generous whitespace, concise product storytelling,
    controlled typography, and image-led sections.
-   **COS:** restrained editorial photography and neutral color palette.
-   **Linear:** clean typography, precise spacing, and disciplined
    interaction states.
-   **Aesop:** quiet product presentation and consistent visual
    language.

Use these as directional references only. LAZAIN BLEU must retain its
own photography, voice, product identity, and conversion hierarchy.
