---
name: Elite Barber Academy
colors:
  surface: "#16130b"
  surface-dim: "#16130b"
  surface-bright: "#3d392f"
  surface-container-lowest: "#110e07"
  surface-container-low: "#1f1b13"
  surface-container: "#231f17"
  surface-container-high: "#2d2a21"
  surface-container-highest: "#38342b"
  on-surface: "#eae1d4"
  on-surface-variant: "#d0c5af"
  inverse-surface: "#eae1d4"
  inverse-on-surface: "#343027"
  outline: "#99907c"
  outline-variant: "#4d4635"
  surface-tint: "#e9c349"
  primary: "#f2ca50"
  on-primary: "#3c2f00"
  primary-container: "#d4af37"
  on-primary-container: "#554300"
  inverse-primary: "#735c00"
  secondary: "#c8c6c5"
  on-secondary: "#303030"
  secondary-container: "#474746"
  on-secondary-container: "#b7b5b4"
  tertiary: "#bfcdff"
  on-tertiary: "#082b72"
  tertiary-container: "#97b0ff"
  on-tertiary-container: "#254188"
  error: "#ffb4ab"
  on-error: "#690005"
  error-container: "#93000a"
  on-error-container: "#ffdad6"
  primary-fixed: "#ffe088"
  primary-fixed-dim: "#e9c349"
  on-primary-fixed: "#241a00"
  on-primary-fixed-variant: "#574500"
  secondary-fixed: "#e5e2e1"
  secondary-fixed-dim: "#c8c6c5"
  on-secondary-fixed: "#1b1b1c"
  on-secondary-fixed-variant: "#474746"
  tertiary-fixed: "#dbe1ff"
  tertiary-fixed-dim: "#b4c5ff"
  on-tertiary-fixed: "#00174b"
  on-tertiary-fixed-variant: "#27438a"
  background: "#16130b"
  on-background: "#eae1d4"
  surface-variant: "#38342b"
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: "700"
    lineHeight: "1.1"
    letterSpacing: -0.04em
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: "700"
    lineHeight: "1.1"
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: "600"
    lineHeight: "1.2"
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "600"
    lineHeight: "1.3"
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.6"
    letterSpacing: "0"
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: "1.6"
    letterSpacing: "0"
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "700"
    lineHeight: "1"
    letterSpacing: 0.15em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "400"
    lineHeight: "1.4"
    letterSpacing: "0"
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 120px
---

# Design System: Elite Barber Academy

**Project ID:** 12355431443805816329

## Brand & Style

This design system embodies the meticulous precision of a master barber. It is built upon a foundation of **Minimalist Luxury**, utilizing high-contrast visuals and a restrained palette to evoke a sense of exclusivity and heritage. The aesthetic is tailored for an elite audience that values craft, technical mastery, and a "high-end agency" level of presentation.

The visual language rejects the casual and the soft. It embraces a rigid, architectural structure that mirrors the sharp lines of a fresh cut. By combining deep, obsidian-toned backgrounds with metallic accents, the system communicates authority and timelessness. The emotional response is one of aspiration—positioning the academy not just as a school, but as a prestigious guild.

## Colors

The color strategy for this design system is rooted in high-contrast "After Hours" luxury.

- **Deep Obsidian (#121212):** The foundation. It provides a limitless depth that makes content feel like it is floating in a void.
- **Dark Charcoal (#1e1e1e):** Used for surface elevation and container backgrounds to create subtle separation from the base.
- **Metallic Gold (#d4af37):** The signature accent. It must be used sparingly to maintain its value—primarily for calls to action, active states, and critical brand moments.
- **Grayscale (White & Light Gray):** Used to maintain strict readability. Text Secondary (#a1a1aa) is specifically tuned to reduce eye strain against the obsidian background while maintaining professional clarity.

## Typography

This design system utilizes **Inter** for its utilitarian precision and modern, neutral profile. The sophistication is achieved through extreme contrast in scale and weight.

Headlines should be set with tight tracking and heavy weights to feel impactful and authoritative. In contrast, "Label-Caps" should be used for metadata and small headers, utilizing wide letter spacing to create an editorial, "high-fashion" feel. Body text is kept clean and legible with generous line heights to ensure the dense dark background does not compromise readability. Use high-contrast white for primary headers and light gray for body content to establish a clear information hierarchy.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model to ensure content feels curated and intentional, rather than fluid or elastic.

A 12-column grid is used for desktop layouts with a substantial 64px outer margin to frame the content like a luxury lookbook. Spacing is governed by an 8px base unit. To maintain the "Minimalist Luxury" feel, use aggressive whitespace (Section Gaps) between major content blocks. This "breathing room" prevents the dark interface from feeling claustrophobic and reinforces the premium nature of the brand.

## Elevation & Depth

This design system avoids traditional soft shadows and "fuzzy" depth. Instead, it utilizes **Tonal Layers** and **Low-Contrast Outlines** to define hierarchy.

- **Level 0 (Background):** Deep Obsidian (#121212) for the canvas.
- **Level 1 (Surface):** Dark Charcoal (#1e1e1e) for cards, navigation bars, and modals.
- **Level 2 (Inlay):** Subtle borders (#333333) are used to define edges.

Depth is communicated through 1px solid strokes rather than drop shadows. For interactive states, depth is signaled by shifting a border color from Subtle (#333333) to Metallic Gold (#d4af37). This creates a "tactile" feel that is sharp and technical, rather than organic.

## Shapes

The shape language is defined by **Extreme Precision**. All containers, buttons, and input fields utilize a 2px corner radius. This is effectively "sharp" to the eye but removes the microscopic harshness of a true 0px corner.

This lack of curvature reinforces the technical, "engineered" aspect of high-end barbering tools and architectural design. Icons should follow this logic—utilizing sharp terminals, 2px stroke weights, and strictly geometric forms.

## Components

### Buttons

Primary buttons are solid Metallic Gold (#d4af37) with black text for maximum contrast. Secondary buttons use a 1px Subtle Border (#333333) with white text. All buttons must have a 2px radius and utilize uppercase "Label-Caps" typography for a formal appearance.

### Input Fields

Inputs are minimalist, featuring a Dark Charcoal (#1e1e1e) fill and a bottom-only 1px border. Upon focus, the border transitions to Metallic Gold. Placeholders are set in Text Secondary.

### Cards

Cards are flat containers using the Surface color (#1e1e1e). They do not use shadows. They are separated from the background by their tonal difference and a 1px Subtle Border.

### Chips & Tags

Used for course categories or skill levels. These are small, rectangular (2px radius) elements with a 1px border. They should never be rounded or pill-shaped.

### Interactive Lists

Lists used for curriculum or pricing should feature hover states that trigger a full-row background color shift or a left-aligned gold accent bar (2px width).

### Additional Components

- **Step Indicators:** Vertical thin lines with gold nodes for academy "learning paths."
- **Stats Display:** Large "Display-XL" gold numbers with small "Label-Caps" descriptors for academy success metrics.
