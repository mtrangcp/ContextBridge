---
name: "ContextBridge — Citrus Bridge Design System"
description: "Warm, minimal editorial developer workbench design system for ContextBridge, pairing warm porcelain surfaces and deep pine ink with luminous citron accents and generous rounded geometry."
---

## Overview

ContextBridge is an AI context engineering platform for software engineers. Its **Citrus Bridge** visual identity replaces cold utilitarian dashboards with a warm minimal editorial developer workbench: calm, spacious, friendly, and purposeful. Warm porcelain canvases (`#F8F7F2`) and pure white elevated cards (`#FFFFFF`) sit beside a soft `#F1F3EC` sidebar, anchored by deep pine (`#163E34`), dark ink (`#172924`), and a signature luminous citron accent (`#C7F464`) reserved strictly for primary actions, budget progress highlights, focus halos, and small brand details.

## Colors

The palette uses a high-clarity warm light theme designed for extended reading and engineering sessions. Primary text uses deep ink (`#172924`) and muted secondary text uses `#55655B` over warm porcelain (`#F8F7F2`) and elevated white surfaces (`#FFFFFF`), bounded by subtle warm borders (`#E1E5DC`). Luminous citron (`#C7F464`) always pairs with deep pine (`#163E34`) text—never white or low-contrast ink. Deep pine (`#163E34`) serves as the secondary primary and active selection color. Semantic status hues—soft mint (`#DDF3E8`) with `#0F766E` for success, amber (`#B45309`) for warnings, and accessible dark coral (`#9D332B`) with `#FFE8E3` for errors—remain independent of the brand accent and always pair with explicit text labels.

```yaml
colors:
  primary: "#C7F464"
  on-primary: "#163E34"
  primary-container: "#ECF9C7"
  on-primary-container: "#163E34"
  secondary: "#163E34"
  on-secondary: "#FFFFFF"
  secondary-container: "#E5ECE8"
  on-secondary-container: "#163E34"
  tertiary: "#FF795E"
  on-tertiary: "#172924"
  tertiary-container: "#FFE8E3"
  on-tertiary-container: "#9D332B"
  success: "#0F766E"
  on-success: "#FFFFFF"
  success-container: "#DDF3E8"
  on-success-container: "#163E34"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#9D332B"
  on-error: "#FFFFFF"
  error-container: "#FFE8E3"
  on-error-container: "#9D332B"
  background: "#F8F7F2"
  on-background: "#172924"
  surface: "#F8F7F2"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F4F5EF"
  surface-container: "#F1F3EC"
  surface-container-high: "#E6EAE0"
  on-surface: "#172924"
  on-surface-variant: "#55655B"
  outline: "#69786F"
  outline-variant: "#E1E5DC"
```

## Typography

**Manrope** drives display headings, page titles, and card headers with an approachable, contemporary humanist voice. **Inter** handles UI body copy (15–16px) and readable labels (13–14px minimum) for effortless scanning. **JetBrains Mono** renders file paths, document IDs, token counts, budgets, and Markdown/code previews with `tabular-nums`.

```yaml
typography:
  display-md:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-xs:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application targets a 1440×900 desktop viewport with responsive laptop support. A calm, fixed `248px` left sidebar (`#F1F3EC`) houses the Citrus Bridge brand mark, workspace switcher, primary navigation (`Overview`, `Knowledge Hub`, `Context Studio`, `Packages`), the `EXPLORE` planned section (`AI Playground`, `Evaluation`, `TokenPilot`, `Integrations`), and `Settings` / account controls. Main content uses generous `24–32px` page margins and `16–24px` gaps, prioritizing breathing room and subtle separators over boxing every block.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal contrast (`#FFFFFF` elevated cards over `#F8F7F2` warm porcelain and `#F1F3EC` sidebar) and crisp `1px` warm borders (`#E1E5DC`) without glassmorphism, gradients over text, or neon glows. Soft ambient shadows are reserved for floating modals or primary focus rings.

## Shapes

Generous, friendly rounded geometry defines the workbench: primary cards and feature banners use `24px` (`rounded-lg`), forms and medium containers use `18px` (`rounded-md`), input containers use `14px` (`rounded`), compact chips use `10px` (`rounded-sm`), and primary/secondary CTAs, navigation pills, and status badges use full `9999px` (`rounded-full`) with `44px` minimum height on interactive buttons.

```yaml
rounded:
  sm: 10px
  DEFAULT: 14px
  md: 18px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are smooth and responsive (`120ms` ease-out for hover, focus halos, and pill toggles; `200ms` cubic-bezier for drawers and modals).

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone**: Calm, helpful, transparent, and developer-focused. Label demo metrics `Illustrative` and future modules `Planned / v0.2`.
- **Action Labels**: Clear verb-noun phrases (`Build Context`, `Add knowledge`, `Save & index`, `Export .md`).
- **Numbers & Code**: Render token counts, budgets, file paths, and versions in `JetBrains Mono` with `tabular-nums`.
- **Do's and Don'ts**: Never place white text on `#C7F464` citron; never use purple/indigo/blue primary buttons; never rely on color alone for status; never claim live RAG/LLM execution or unverified stack choices.

## Components

Component implementations live as individual HTML sticker sheet files in `components/`. Each file contains the canonical, styled HTML components with `<!-- COMPONENT: name -->` comment markers.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
