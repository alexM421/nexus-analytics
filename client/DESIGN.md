# Design System Specification: The Informed Architect

## 1. Creative North Star: The Informed Architect
This design system moves beyond the "Standard SaaS" aesthetic to embrace the persona of **The Informed Architect**. In a high-density enterprise environment, the UI should feel like a precision instrument—authoritative, structural, and deeply layered. 

We reject the "flat" web. Instead, we embrace **Tonal Architecture**: a method where hierarchy is defined by light-emitting surfaces and atmospheric depth rather than lines and boxes. The goal is to reduce cognitive load in low-light environments by treating the interface as a physical workspace of stacked obsidian glass and light-etched data.

---

## 2. Color & Atmospheric Theory
The palette is rooted in a "Deep Slate" foundation. We move away from pure blacks to maintain a sense of air and sophisticated "inkiness."

### Core Palette (Material Convention)
- **Background:** `#060e20` (The void; the base of the architect's desk)
- **Surface:** `#060e20` (Standard workspace)
- **Surface Container (Lowest to Highest):** 
  - `Lowest (#000000)` | `Low (#091328)` | `High (#141f38)` | `Highest (#192540)`
- **Primary (Action):** `#a3a6ff` (Indigo-vibrant, high legibility)
- **Secondary (Data/Success):** `#69f6b8` (Emerald-vibrant, for precision metrics)
- **Tertiary (Focus):** `#47c4ff` (Cerulean, for secondary data streams)

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. 
Structure must be achieved through **Background Color Shifts**. To separate a sidebar from a main content area, place a `surface-container-low` section against the `surface` background. The human eye will perceive the boundary through the shift in tonal value.

### The "Glass & Gradient" Rule
To inject "soul" into the enterprise environment:
- **Floating Modals/Popovers:** Use `surface-bright (#1f2b49)` with a 60% opacity and a `24px` backdrop-blur.
- **Primary Actions:** Instead of flat indigo, use a linear gradient from `primary (#a3a6ff)` to `primary-dim (#6063ee)` at a 135-degree angle. This gives buttons a tactile, light-emitting quality.

---

## 3. Typography: Structural Manrope
Manrope is used as a geometric, functional typeface that mirrors architectural blueprints. 

- **Display (lg/md/sm):** 3.5rem to 2.25rem. Use for high-level data summaries. Letter spacing: `-0.02em`.
- **Headline (lg/md/sm):** 2rem to 1.5rem. Bold weights only. These are your "Structural Pillars."
- **Title (lg/md/sm):** 1.375rem to 1rem. Semi-bold. Used for module headers.
- **Body (lg/md/sm):** 1rem down to 0.75rem. Regular weight. 
- **Labels:** 0.75rem to 0.6875rem. All-caps with `0.05em` letter spacing for a "Technical Blueprint" feel.

**Editorial Tip:** Use `on-surface-variant (#a3aac4)` for body text to reduce eye strain, reserving `on-surface (#dee5ff)` exclusively for headlines and primary data points to create a "Visual Punch."

---

## 4. Elevation & Depth: Tonal Layering
We do not use structural shadows to create "lift." We use **Luminance Stacking**.

### The Layering Principle
1. **Base Level:** `surface` (#060e20).
2. **Content Areas:** `surface-container-low` (#091328).
3. **Interactive Cards:** `surface-container` (#0f1930).
4. **Hover States/Active Elements:** `surface-container-highest` (#192540).

### Ambient Shadows
If an element must float (e.g., a Global Search bar), use a "Tinted Glow":
- **Shadow:** `0px 20px 40px rgba(0, 0, 0, 0.4)` combined with a subtle outer glow of `0px 0px 8px rgba(163, 166, 255, 0.1)`.

### The Ghost Border Fallback
If contrast testing fails, use a **Ghost Border**: `outline-variant (#40485d)` at **15% opacity**. It should be felt, not seen.

---

## 5. Component Guidelines

### Buttons (The "Light-Source" Variants)
- **Primary:** Gradient fill (`primary` to `primary-dim`). Corner radius `0.25rem`. No border.
- **Secondary:** Ghost style. No fill. `outline` (#6d758c) at 30% opacity. On hover, transition to 100% opacity.
- **Tertiary:** Text only in `primary`. Underline on hover only.

### Cards & Data Modules
- **Rule:** Forbid divider lines. 
- **Execution:** Use the Spacing Scale `4 (0.9rem)` or `5 (1.1rem)` to create gutters. Content should be grouped by proximity. If a card contains nested data, the inner container must be one step darker/lighter in the `surface-container` scale.

### Input Fields
- **Base State:** Fill `surface-container-high`, corner radius `0.25rem`. 
- **Focus State:** Border becomes `primary` (#a3a6ff) but at 50% opacity, with a `2px` inner glow of the same color. 
- **Label:** Must use `label-sm` in `on-surface-variant`.

### Data Visualization (The Emerald & Indigo Scale)
- Use `secondary (#69f6b8)` for "Active/Positive" streams.
- Use `primary (#a3a6ff)` for "Baseline/Primary" streams.
- Use `error (#ff6e84)` sparingly for "Anomalies."

---

## 6. Do’s and Don'ts

### Do
- **Do** stack surfaces to create hierarchy. Think like an architect building a 3D model.
- **Do** use asymmetrical layouts for dashboards (e.g., a 70/30 split where the 30% sidebar is a different surface tone).
- **Do** use the `0.25rem` (4px) corner radius strictly. It is the "Atomic Unit" of the system's sharpness.

### Don’t
- **Don’t** use 100% white text. Use `on-surface (#dee5ff)` to keep the UI "Atmospheric."
- **Don’t** use dividers (`<hr>`). Use vertical whitespace from the Spacing Scale (e.g., `10 (2.25rem)` between modules).
- **Don’t** use "Drop Shadows" that are black or grey. If a shadow is needed, tint it with the `primary` or `surface-tint` color.

---

## 7. Signature Layout Component: The "Architect’s Pane"
In this system, primary navigation or high-density utility panels should use the **Architect’s Pane** style:
- **Background:** `surface-container-lowest` (#000000)
- **Opacity:** 85%
- **Blur:** 20px
- **Edge:** A `top` and `left` Ghost Border (10% opacity) to simulate a light source hitting the top-left of the screen.