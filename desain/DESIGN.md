---
name: Civic Sanctuary
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#40484b'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#70787c'
  outline-variant: '#c0c8cb'
  surface-tint: '#306576'
  primary: '#003441'
  on-primary: '#ffffff'
  primary-container: '#0f4c5c'
  on-primary-container: '#87bbce'
  inverse-primary: '#9acee1'
  secondary: '#2c694e'
  on-secondary: '#ffffff'
  secondary-container: '#aeeecb'
  on-secondary-container: '#316e52'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cca730'
  on-tertiary-container: '#4f3e00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b6ebfe'
  primary-fixed-dim: '#9acee1'
  on-primary-fixed: '#001f28'
  on-primary-fixed-variant: '#114d5d'
  secondary-fixed: '#b1f0ce'
  secondary-fixed-dim: '#95d4b3'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#0e5138'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 1.5rem
  margin-mobile: 1rem
  margin-desktop: 2.5rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 2rem
---

## Brand & Style
The design system is anchored in **Corporate Modernism** with a focus on accessibility and institutional trust. It balances the formal requirements of a government portal with the warmth of community-focused religious and educational services. 

The aesthetic is characterized by high legibility, generous whitespace, and a structured information hierarchy. It avoids unnecessary decorative elements, favoring clarity and functional beauty to ensure users of all digital literacies can navigate public services, school registries, and statistical data with ease.

## Colors
The palette uses a **Deep Teal** as the primary anchor to convey authority and stability. **Emerald Green** serves as the secondary color, specifically designated for growth-oriented sectors like Education and Religious Affairs. **Warm Gold** is used sparingly as an accent for excellence indicators, featured content, or primary call-to-action highlights.

The background is a neutral, very light gray to reduce eye strain and provide a clean canvas for data-heavy tables and maps. Functional colors (success, warning, error) should follow standard accessibility ratios against the white surface-container.

## Typography
This design system utilizes **Inter** across all levels to maintain a systematic, utilitarian feel that excels in data-dense environments. 

Headlines use tighter letter spacing and heavier weights to establish a clear hierarchy. Body text is optimized for readability with a 1.5x line height. For the Filament-based admin and public tables, `label-sm` is used for column headers in all-caps to differentiate metadata from row content.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for desktop to maintain the "official portal" feel, centering content within a 1280px max-width container. On mobile devices, it transitions to a fluid single-column layout with 16px side margins.

A 12-column grid is used for the News Grid and Service Directories. 
- **News Grid:** 3 columns on desktop, 1 column on mobile.
- **Statistics/Cards:** 4 columns on desktop, 2 columns on tablet.
- **Form Layouts:** Centered 6-column span for better focus on desktop.

## Elevation & Depth
The design system employs **Tonal Layers** supplemented by **Ambient Shadows**. Surfaces are primarily flat white, with depth used to signify interactivity or containment:

1.  **Level 0 (Base):** Light gray background (`#F8F9FA`).
2.  **Level 1 (Cards/Sections):** White surface with a very soft, diffused shadow (4px blur, 2% opacity) and a 1px border (`#E5E7EB`).
3.  **Level 2 (Hover/Modals):** Increased shadow spread (12px blur, 5% opacity) to indicate active engagement.

Interactive maps should sit on Level 1, while data tables should remain flat with subtle row dividers to maintain clarity.

## Shapes
A **Rounded** strategy (0.5rem / 8px) is applied to all primary UI elements including input fields, buttons, and card containers. This softens the formal nature of the government portal, making it feel more approachable and modern. 

Buttons use the standard `rounded-md` (0.5rem), while large featured news images or map containers may use `rounded-lg` (1rem) to create a distinct visual frame.

## Components
### Buttons
- **Primary:** Deep Teal background, white text. High contrast, 8px radius.
- **Secondary:** Emerald Green, used for "Apply" or "Register" actions related to schools/worship.
- **Tertiary:** Outline style with Deep Teal border for less urgent navigation.

### Cards
Cards for "Houses of Worship" and "Religious Schools" must include a top-aligned image, a title in `headline-sm`, and metadata labels (Location, Capacity) using `label-md`.

### Tables (Filament Stack)
Tables should prioritize horizontal space. Use "Zebra Striping" with a very faint gray for rows. Action buttons in tables should be icon-only or minimal text to reduce visual clutter.

### Interactive Maps
Maps should feature custom markers using the Primary (Teal) and Secondary (Green) colors to differentiate between educational and religious sites.

### News Grid
Standardized aspect ratio (16:9) for thumbnails. Titles are limited to two lines followed by a `label-sm` date stamp.