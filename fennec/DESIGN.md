# FENNEC Design System

## Strategy

Terracotta & Olive. Warm earth against living green. Stone, clay, sage, and cream — grounded in the Mediterranean landscape. Where v1 was gold + blue (desert jewel tones), this is raw, tactile, organic. Inspired by Tunisian pottery, olive groves, and sun-baked architecture. Feels like a travel companion, not a telco utility.

## Color

### Light
- Background: `#F7F4F0` — warm stone
- Surface: `#FFFFFF` — white
- Surface alt: `#EFEAE4` — slightly darker stone
- Brand: `#C76B4A` — terracotta clay
- Brand hover: `#B05A3A`
- Brand light: `#E08B6A`
- Brand bg: rgba(199,107,74,0.10)
- Secondary: `#8BA888` — sage olive
- Secondary hover: `#7A9778`
- Secondary bg: rgba(139,168,136,0.10)
- Text: `#2C2420` — warm dark brown
- Text secondary: `#6B5E54` — warm brown-grey
- Text muted: `#9E8E82` — warm light brown
- Accent: `#D4A04A` — warm amber, used sparingly
- Border: `#E2D8CE`
- Error: `#C44444`
- Success: `#3A8A5A`

### Dark
- Background: `#1A1614` — deep charcoal
- Surface: `#221E1A`
- Surface alt: `#2A2420`
- Brand: `#E08B6A` — brighter terracotta
- Brand hover: `#D47A58`
- Secondary: `#8BA888`
- Text: `#EDE4DA` — warm cream
- Text secondary: `#A69486`
- Text muted: `#6B5E54`
- Border: `#332C28`
- Accent: `#D4A04A`

## Typography

- **Display**: `"Cabinet Grotesk"`, sans-serif. All headings, hero, large type. Weight range 500-800. Tight tracking (-0.02em to -0.04em).
- **Body**: `"Plus Jakarta Sans"`, sans-serif. Body copy, UI text, labels. Weight range 400-600.
- **Mono**: `"JetBrains Mono"`, monospace. Code, technical data, ICCIDs.
- **Arabic fallback**: `"Noto Kufi Arabic"`, sans-serif. Applied via `dir="rtl"`.

### Scale
- Hero display: `clamp(3rem, 6vw, 5.5rem)` — bold, confident
- H1: `clamp(2rem, 3.5vw, 3rem)`
- H2: `clamp(1.5rem, 2.5vw, 2.25rem)`
- H3: `clamp(1.25rem, 2vw, 1.75rem)`
- Body: `1rem` / `0.9375rem` (small)
- Small/caption: `0.8125rem`

### Rules
- Body line length: 65-75ch max-width
- `text-wrap: balance` on h1-h3
- No all-caps body copy. Only short labels (≤4 words).
- No letter-spacing tighter than -0.04em on display.
- No gradient text.

## Spacing
- Section padding: `py-20 sm:py-28`
- Card padding: `p-5` (1.25rem)
- Grid gap: `gap-6`
- Stack gap (vertical rhythm): `space-y-4` / `space-y-6`
- Max content width: `max-w-7xl`

## Border Radius
- Cards: 16px — airbnb-style generous rounding
- Buttons: 12px
- Inputs: 12px
- Badges: 8px
- Small elements: 6px
- Full pill: only for tags/chips

## Shadows
- Card: `0 1px 3px rgba(44, 36, 32, 0.06), 0 1px 2px rgba(44, 36, 32, 0.04)`
- Elevated: `0 4px 16px rgba(44, 36, 32, 0.08)`
- Modal: `0 20px 60px rgba(44, 36, 32, 0.15)`

## Motion
- Duration: 200-300ms for UI, 400-600ms for reveals
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` — exponential out
- Reduced motion: all animations respect `prefers-reduced-motion`
- No bounce, no elastic
- Stagger children at 80-120ms intervals

## Glass
- Reserved for Navbar and modals only
- Navbar: background `rgba(247, 244, 240, 0.85)` light / `rgba(26, 22, 20, 0.85)` dark, blur 12px

## Components

### Card
- Radius: 16px
- Border: 1px solid var(--border-default)
- Shadow: card shadow
- No side-stripe borders, no nested cards, no excessive rounding

### Button
- Radius: 12px
- Padding: 10px 20px (md), 12px 28px (lg)
- Primary: brand bg, white text, hover: brand hover
- Outline: border only, no bg
- Ghost: no border/bg, text only
- Font: 600 weight

### Input
- Radius: 12px
- Border: 1px solid border
- Focus: 2px brand ring
- No floating labels — top labels only

### Badge
- Radius: 8px
- Padding: 4px 10px
- Font: 500 weight, 0.8125rem

### Experience Card (Plan)
- Tall card with image area (~55% of card height)
- Gradient/color placeholder image
- Price badge floating on image bottom-left
- Title, details below image
- 16px border-radius
- Subtle shadow, no border on hover

### Fenn Mascot
- SVG character, reserved for: loading states, empty states, 404 page, success confirmations
- NOT featured in hero or primary content areas
- Poses: standing, waving, excited, sitting, sleeping, listening
- Expressions: neutral, happy, excited, sleepy, sad
- Clean geometric vector aesthetic. No hand-drawn style.

### Fenn Motif
- Geometric fox ear shapes used as decorative background elements
- Subtle paw-print icon for bullet points, step indicators
- Fox silhouette cutouts in section dividers (limited)
