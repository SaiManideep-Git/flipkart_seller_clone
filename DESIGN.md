---
name: "Flipkart Seller Hub"
description: "A light-mode, high-clarity e-commerce seller operations design system combining crisp white data cards, soft ice-blue tonal surfaces, and high-contrast cobalt and canary brand accents."
---

## Overview

Flipkart Seller Hub is a high-trust, data-dense merchant operations portal designed for online marketplace sellers managing listings, inventory, orders, payments, and growth insights. The interface prioritizes scannability, immediate actionability, and calm visual hierarchy so sellers can monitor daily KPIs and resolve critical account tasks without cognitive overload.

The system follows a **Corporate / Modern** aesthetic anchored in a **light-mode** polarity. Crisp `#FFFFFF` elevated cards sit atop cool ice-blue and periwinkle tonal surfaces, paired with authoritative cobalt blue (`#0056C3` / `#2874F0`) for primary actions and energetic canary yellow (`#FFE500`) for promotional highlights and brand recognition.

## Colors

The palette pairs an accessible deep cobalt primary (`#0056C3`) with Flipkart's signature brand blue (`#2874F0`) and canary yellow (`#FFE500`) accents, grounded by cool slate-tinted neutrals and soft ice-blue surface containers.

- **Primary:** Deep cobalt (`#0056C3` in light mode, `#AFC6FF` in dark mode) drives primary buttons, active navigation states, links, and focus indicators.
- **Secondary & Brand Yellow:** Warm canary yellow (`#FFE500` / `#FAE100`) highlights brand identity marks and high-priority promotional CTAs, always paired with dark ink text for legibility.
- **Surfaces:** A layered light-blue surface hierarchy separates the pale periwinkle page canvas (`#F7F9FF`) and carousel container (`#F0F4FC`) from pure white (`#FFFFFF`) KPI and action cards.
- **Status & Semantic Roles:** Crimson (`#BA1A1A`) and soft blush containers (`#FFDAD6`) surface critical account compliance alerts (such as GSTIN or RTD deadlines), while emerald (`#15803D`) and amber (`#B45309`) communicate positive fulfillment and pending states.

```yaml
colors:
  brand-blue: "#2874F0"
  brand-yellow: "#FFE500"
  light:
    success: "#15803D"
    warning: "#B45309"
    info: "#0369A1"
    primary: "#0056C3"
    on-primary: "#FFFFFF"
    primary-container: "#1F6FEB"
    on-primary-container: "#FEFCFF"
    secondary: "#6A5F00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FAE100"
    on-secondary-container: "#373100"
    tertiary: "#9A4100"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#C15300"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F9FF"
    on-background: "#171C22"
    surface: "#F7F9FF"
    surface-dim: "#D6DAE2"
    surface-bright: "#F7F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F4FC"
    surface-container: "#EAEEF6"
    surface-container-high: "#E4E8F0"
    surface-container-highest: "#DEE3EA"
    on-surface: "#171C22"
    surface-variant: "#DEE2F3"
    on-surface-variant: "#424754"
    outline: "#727786"
    outline-variant: "#C2C6D6"
    inverse-surface: "#2C3137"
    inverse-on-surface: "#EDF1F9"
    inverse-primary: "#AFC6FF"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

- **Display / Headings & KPI Numerals:** `Wix Madefor Display`
- **Body, Labels & Navigation:** `Instrument Sans`
- **Monospace (SKUs, FSNs, GSTINs, Order IDs):** `Spline Sans Mono`

## Layout & Spacing

- `rail-width: 76px`
- `header-height: 60px`
- `page-margin: 24px`
- `gutter-md: 16px`
- `section: 32px`

## Shapes & Motion

- `rounded`: `sm: 4px`, `DEFAULT: 8px`, `md: 12px`, `lg: 16px`, `xl: 24px`, `full: 9999px`
- `state-change`: `100ms ease-out`
- `carousel-slide`: `220ms cubic-bezier(0.2, 0, 0, 1)`
