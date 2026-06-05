# 🦊 FENNEC — eSIM Platform for Tunisia
### Full Development Master Plan · React + TypeScript · v1.0

---

> **App Name:** FENNEC  
> **Tagline:** *"The Desert Knows No Borders"*  
> **Mission:** Tunisia's first eSIM platform — connecting travelers worldwide through the spirit of the Fennec Fox: small, smart, and built to thrive anywhere on Earth.

---

## Table of Contents

1. [Brand Identity](#1-brand-identity)
2. [Design System](#2-design-system)
3. [App Architecture](#3-app-architecture)
4. [Pages & Components](#4-pages--components)
5. [Mascot — Fenn](#5-mascot--fenn)
6. [Authentication & Roles](#6-authentication--roles)
7. [Admin Dashboard](#7-admin-dashboard)
8. [Payment Integration](#8-payment-integration)
9. [eSIM Provisioning Flow](#9-esim-provisioning-flow)
10. [Internationalization](#10-internationalization)
11. [Dark / Light Mode](#11-dark--light-mode)
12. [PWA & Mobile](#12-pwa--mobile)
13. [Tech Stack & File Structure](#13-tech-stack--file-structure)
14. [API Endpoints](#14-api-endpoints)
15. [Development Phases](#15-development-phases)
16. [Definition of Done](#16-definition-of-done)

---

## 1. Brand Identity

### Name: FENNEC

The Fennec Fox is endemic to the Sahara desert of Tunisia — it is the national animal, the symbol of the Tunisian football team, and one of the most recognizable creatures of North Africa. It is also the perfect metaphor for this product:

- **Travels everywhere** — Fennec foxes roam vast territories
- **Adapts to any environment** — hot deserts, cold nights, everywhere
- **Small but mighty** — powerful technology in a sleek package
- **Iconic** — immediately recognizable across cultures

### Taglines (by language)
- **English:** *"The Desert Knows No Borders"*
- **French:** *"Le Désert Ne Connaît Pas de Frontières"*
- **Arabic:** *"الصحراء لا تعرف حدوداً"*

### Brand Personality
| Trait | Expression |
|-------|-----------|
| Adventurous | Bold colors, dynamic layouts, motion |
| Trustworthy | Clean forms, security badges, clear pricing |
| Tunisian | Sahara palette, Arabesque patterns, local payment methods |
| Playful | Fenn mascot, micro-animations, celebration moments |
| Modern | Glassmorphism, gradient meshes, crisp typography |

### Logo Concept
- **Symbol:** Fennec Fox head — minimalist, geometric, Disney/Pixar style
  - Large expressive ears (the Fennec's signature feature)
  - A tiny crescent moon or star near the ear (nod to the Tunisian flag)
  - Warm sand-gold body with a cream/white underbelly
- **Wordmark:** "FENNEC" in a bold, slightly rounded custom-feel font
  - The two N's connected subtly to suggest connectivity/network
- **Lockup:** Symbol left + wordmark right (horizontal), or symbol top + wordmark bottom (stacked)

---

## 2. Design System

### 2.1 Color Palette

The palette draws from the Tunisian landscape: Sahara sands, Mediterranean blues, oasis greens, sunset reds, and white medina walls.

```css
/* ─────────────────────────────────────────── */
/* LIGHT MODE                                  */
/* ─────────────────────────────────────────── */

/* Backgrounds */
--bg-primary:        #FBF7F0;   /* warm off-white — medina wall */
--bg-secondary:      #F3EBD8;   /* light sand */
--bg-card:           #FFFFFF;
--bg-glass:          rgba(255, 255, 255, 0.65); /* glassmorphism */

/* Brand / Primary — Sahara Gold */
--brand-50:          #FFF8E7;
--brand-100:         #FFE9B0;
--brand-200:         #FFD97A;
--brand-300:         #FFC843;
--brand-400:         #FFB800;   /* ← pure gold, main accent */
--brand-500:         #E6A200;
--brand-600:         #CC8C00;

/* Accent — Tunisian Red */
--accent-red:        #D42B2B;   /* flag red */
--accent-red-light:  #FF5555;

/* Accent — Mediterranean */
--accent-sea:        #0A7EA4;   /* deep Mediterranean blue */
--accent-sea-light:  #38BDF8;
--accent-sea-muted:  #BAE6FD;

/* Accent — Oasis */
--accent-oasis:      #059669;   /* deep green */
--accent-oasis-light:#34D399;

/* Text */
--text-primary:      #1A1108;   /* near-black warm */
--text-secondary:    #6B5E4A;   /* warm brown-gray */
--text-muted:        #A8957D;
--text-inverse:      #FFFFFF;

/* Borders */
--border-default:    #E8DCC8;
--border-strong:     #C4A882;

/* ─────────────────────────────────────────── */
/* DARK MODE                                   */
/* ─────────────────────────────────────────── */

--bg-primary-dark:   #0F0D0A;   /* deep desert night */
--bg-secondary-dark: #1A1510;   /* dark sand dune */
--bg-card-dark:      #211C15;
--bg-glass-dark:     rgba(30, 24, 16, 0.75);

/* In dark mode, brand gold intensifies */
--brand-400-dark:    #FFB800;
--brand-300-dark:    #FFC843;

/* Stars in the desert sky — subtle sparkle accents */
--star-accent:       #FFE566;
--star-dim:          #7A6A3A;

/* Text dark */
--text-primary-dark: #F5EDD8;
--text-secondary-dark:#B0986E;
--text-muted-dark:   #6B5738;
```

### 2.2 Typography

```css
/* Display / Hero — Sour Gummy (Google Fonts) */
/* Rounded, playful, modern — perfect for the Fennec brand */
--font-display: 'Sour Gummy', cursive;

/* Headings — Cabinet Grotesk (Fontshare) */
/* Geometric sans-serif with personality */
--font-heading: 'Cabinet Grotesk', sans-serif;

/* Body — Plus Jakarta Sans (Google Fonts) */
/* Clean, versatile, excellent Arabic pairing potential */
--font-body: 'Plus Jakarta Sans', sans-serif;

/* Arabic — Noto Kufi Arabic (Google Fonts) */
/* Modern geometric Kufi style, pairs beautifully with Latin */
--font-arabic: 'Noto Kufi Arabic', sans-serif;

/* Mono (admin / code sections) — JetBrains Mono */
--font-mono: 'JetBrains Mono', monospace;

/* Scale */
--text-xs:   0.75rem;   /* 12px */
--text-sm:   0.875rem;  /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg:   1.125rem;  /* 18px */
--text-xl:   1.25rem;   /* 20px */
--text-2xl:  1.5rem;    /* 24px */
--text-3xl:  1.875rem;  /* 30px */
--text-4xl:  2.25rem;   /* 36px */
--text-5xl:  3rem;      /* 48px */
--text-6xl:  3.75rem;   /* 60px — hero only */
--text-7xl:  4.5rem;    /* 72px — display only */
```

### 2.3 Spacing & Radius

```css
--space-1: 0.25rem;   --space-2: 0.5rem;
--space-3: 0.75rem;   --space-4: 1rem;
--space-6: 1.5rem;    --space-8: 2rem;
--space-12: 3rem;     --space-16: 4rem;
--space-24: 6rem;

--radius-sm:   6px;
--radius-md:   12px;
--radius-lg:   18px;
--radius-xl:   24px;
--radius-2xl:  32px;
--radius-full: 9999px;
```

### 2.4 Shadows & Effects

```css
/* Light mode cards */
--shadow-card:   0 2px 12px rgba(180, 140, 60, 0.12);
--shadow-raised: 0 8px 32px rgba(180, 140, 60, 0.18);
--shadow-float:  0 20px 60px rgba(180, 140, 60, 0.22);

/* Glow effects (brand actions) */
--glow-gold:  0 0 24px rgba(255, 184, 0, 0.40);
--glow-sea:   0 0 24px rgba(10, 126, 164, 0.35);

/* Glassmorphism */
--glass-blur:   blur(16px);
--glass-border: 1px solid rgba(255, 255, 255, 0.20);

/* Dark mode glow — stars in the night */
--glow-gold-dark: 0 0 40px rgba(255, 184, 0, 0.55);
```

### 2.5 Decorative Visual Language

The visual language layers **three Tunisian environments**:

**1. Sahara Desert**
- Flowing sand dune curves as section dividers (SVG wave paths, warm tan fills)
- Subtle noise/grain texture on backgrounds (CSS filter or pseudo-elements)
- Arabesque geometric border patterns (SVG, used as decorative accents)
- "Sand drift" particle animations (rare, homepage only)

**2. Mediterranean Sea**
- Deep blue gradients on pricing / featured plan sections
- Wave-like motion on certain UI elements (CSS clip-path animation)
- Light refraction effect on glass cards

**3. Desert Night Sky**
- Dark mode uses deep midnight warm-blacks
- Tiny star particles (CSS keyframes or canvas) in hero dark mode
- Crescent moon / star motifs (from Tunisian flag) as decorative elements

---

## 3. App Architecture

```
FENNEC
├── Public Routes (no auth required)
│   ├── /                    → Landing (Hero + Plans preview + How It Works + About)
│   ├── /plans               → Full plan browser
│   ├── /plans/:id           → Plan detail
│   ├── /how-it-works        → Step-by-step guide
│   ├── /support             → FAQ + contact + chat
│   ├── /about               → About Tunisie Telecom + FENNEC story
│   ├── /login               → Login page
│   ├── /register            → Sign up page
│   └── /forgot-password     → Password reset
│
├── User Routes (auth required)
│   ├── /dashboard           → User dashboard (my eSIMs, usage)
│   ├── /dashboard/esims     → All eSIMs list
│   ├── /dashboard/esims/:id → eSIM detail + QR code
│   ├── /dashboard/topup/:id → Top-up specific eSIM
│   ├── /dashboard/orders    → Order history
│   ├── /dashboard/profile   → Profile settings
│   └── /checkout            → Checkout wizard
│
└── Admin Routes (admin auth required)
    ├── /admin               → Admin overview dashboard
    ├── /admin/plans         → Manage eSIM plans (CRUD)
    ├── /admin/orders        → All orders
    ├── /admin/users         → User management
    ├── /admin/esims         → Provisioned eSIMs
    ├── /admin/payments      → Payment transactions
    ├── /admin/analytics     → Charts & KPIs
    ├── /admin/staff         → Manage staff accounts & roles
    ├── /admin/promotions    → Promo codes, offers
    └── /admin/settings      → App settings
```

### User Roles

| Role | Access | Description |
|------|--------|-------------|
| `customer` | User routes | Regular traveler purchasing eSIMs |
| `support_agent` | Orders, Users (read), eSIMs | Customer support team |
| `plan_manager` | Plans CRUD, Analytics (read) | Product team managing eSIM plans |
| `finance` | Payments, Orders, Analytics | Finance team monitoring revenue |
| `admin` | Full admin access | Senior Tunisie Telecom staff |
| `super_admin` | Everything + staff management | Full system control |

---

## 4. Pages & Components

### 4.1 Landing Page (`/`)

**Section 1 — Hero**
```
Visual concept: Split scene — left half is Sahara dunes at golden hour,
right half is the Mediterranean sea at dusk. In the center, Fenn the
Fennec Fox stands on a sand dune looking at the horizon, holding a
glowing phone that shows a world map with connected dots.

Layout (mobile-first):
┌─────────────────────────────────────────┐
│  [FENNEC logo]         [🌐 EN] [☀️] [→Login]│  ← sticky glassmorphism nav
├─────────────────────────────────────────┤
│                                         │
│    [Fenn illustration — animated]       │
│         standing on sand dune           │
│                                         │
│   The Desert Knows                      │
│   No Borders.          ← display font  │
│                                         │
│   Tunisia's first eSIM for travelers.   │
│   190+ countries. Instant activation.   │
│                                         │
│   [ 🦊 Get Your eSIM ]  ← gold CTA     │
│   [ See Coverage 🌍 ]   ← ghost btn    │
│                                         │
│   ⚡ Instant  •  🔒 Secure  •  🌍 190+ │
└─────────────────────────────────────────┘
   ↕ sand dune SVG wave divider
```

Desktop: Fenn on the right (40% width), text on the left, with a looping sand particle / star animation behind.

**Section 2 — Featured Plans (Plans Preview)**
- Horizontal scroll on mobile, 3-column grid on desktop
- Show top 3-4 popular plans with Fenn's "picks"
- Fenn speech bubble: "Popular with Tunisian travelers!"
- "See All Plans →" CTA at the end

**Section 3 — How It Works** (abbreviated, 3 steps only)
- Animated numbered steps with Fenn illustrating each
- "Learn more →" links to `/how-it-works`

**Section 4 — Why FENNEC** (trust signals)
```
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│  🕐      │  │  🌍      │  │  💳      │  │  🇹🇳    │
│  Instant │  │  190+    │  │  Pay     │  │  Made    │
│  Setup   │  │Countries │  │  Local   │  │  in TN   │
│  < 2min  │  │Covered   │  │  Methods │  │          │
└──────────┘  └──────────┘  └──────────┘  └──────────┘
```
Cards with glassmorphism and sand-pattern backgrounds.

**Section 5 — Testimonials**
- 3 traveler quotes with avatar (illustrations, not photos)
- Swipeable carousel on mobile

**Section 6 — Tunisia Section** ("Proud to be Tunisian")
- Full-width section with a Tunisian landscape gradient background
- Brief text about Tunisie Telecom's legacy + FENNEC's mission
- Arabesque border pattern along top/bottom edges
- "About Us →" link

**Section 7 — FAQ Teaser** (3 most common questions)
- Expandable accordions
- "More Questions →" → `/support`

**Footer**
- FENNEC logo + tagline
- Links: Plans | How It Works | Support | About
- Legal: Privacy Policy | Terms
- Language switcher
- Dark/light mode toggle
- Social: Facebook, Instagram, LinkedIn
- Copyright: © 2026 FENNEC by Tunisie Telecom

---

### 4.2 Plans Page (`/plans`)

**Layout:**
```
┌─────────────────────────────────────────────┐
│  🔍 Search plans          [Filter ▼] [Sort ▼]│
├───────────────────────────────────────────  ┤
│  [All] [Europe] [Asia] [Americas] [MENA] [Global] ← pill tabs
├─────────────────────────────────────────────┤
│                                             │
│  ┌───────────┐  ┌───────────┐  ┌─────────┐ │
│  │ 🌍 EUROPE │  │ 🌏 ASIA   │  │🌎GLOBAL │ │ ← Plan Cards
│  │           │  │           │  │         │ │
│  │  5GB·30D  │  │  3GB·15D  │  │ 10GB·60D│ │
│  │ 38 países │  │ 22 países │  │190 pays │ │
│  │           │  │           │  │         │ │
│  │ 19.99 TND │  │ 14.99 TND │  │39.99 TND│ │
│  │ [Buy Now] │  │ [Buy Now] │  │[Buy Now]│ │
│  └───────────┘  └───────────┘  └─────────┘ │
└─────────────────────────────────────────────┘
```

**Plan Card Anatomy:**
```
┌────────────────────────────────────┐
│ [Region flag/illustration]   [HOT🔥]│  ← badge (optional)
│                                    │
│ EUROPE EXPLORER                    │  ← plan name, heading font
│ 38 countries · 4G/LTE             │
│ ─────────────────────────────────  │
│ 📊 5 GB     📅 30 days            │
│ 📞 Data only                       │
│ ─────────────────────────────────  │
│         19.99 TND                  │  ← large price
│         ~5.80 USD                  │  ← secondary currency (small)
│                                    │
│ [     Buy Now 🦊     ]             │  ← gold CTA button
│ [  View Details  ]                 │  ← ghost button
└────────────────────────────────────┘
```

**Hover state:** Card lifts (translate-y), gold glow appears, Fenn peeks from corner.

**Filter Panel (Bottom sheet on mobile, sidebar on desktop):**
- Duration: 7 days / 15 days / 30 days / 60 days / 90 days
- Data: 1GB / 3GB / 5GB / 10GB / 20GB / Unlimited
- Type: Data only / Data + Calls / Data + Calls + SMS
- Speed: 4G / 5G
- Price range: slider (in TND)
- Region: checkboxes

---

### 4.3 Plan Detail Page (`/plans/:id`)

```
┌─────────────────────────────────────────┐
│ [← Back to Plans]                       │
│                                         │
│ [Large region illustration with Fenn]   │
│                                         │
│  EUROPE EXPLORER                        │
│  🌟 Most Popular                        │
│                                         │
│  ┌─────────────┬────────────────────┐   │
│  │  5 GB       │ 30 Days            │   │
│  │  Data       │ Validity           │   │
│  ├─────────────┼────────────────────┤   │
│  │  4G/LTE     │ 38 Countries       │   │
│  │  Speed      │ Coverage           │   │
│  └─────────────┴────────────────────┘   │
│                                         │
│  Countries covered:                     │
│  🇫🇷 France  🇩🇪 Germany  🇮🇹 Italy ...  │
│  [Show all 38 ↓]                        │
│                                         │
│  ──────────────────────────────────     │
│   Total: 19.99 TND                      │
│  [ Add to Cart 🦊 ]                     │
│  [Share this plan 📤]                   │
└─────────────────────────────────────────┘
```

- Interactive country map (d3 or react-simple-maps) highlighting covered countries
- Sticky "Buy" bar on mobile (fixed bottom)
- Related plans section at bottom

---

### 4.4 How It Works Page (`/how-it-works`)

**6-step illustrated guide with Fenn at each step:**

```
Step 1: Choose Your Plan
  Fenn illustration: looking at a map choosing destination
  "Browse plans by region or destination. Filter by data size and duration."

Step 2: Create Your Account
  Fenn illustration: filling in a form happily
  "Quick sign-up with email. No paperwork, no store visit."

Step 3: Choose How to Pay
  Fenn illustration: holding different payment cards
  "Pay with bank card, Flouci, Kash, or phone credit (USSD)."

Step 4: Receive Your eSIM
  Fenn illustration: phone showing a QR code, excited
  "Your eSIM arrives instantly by email and in your dashboard."

Step 5: Scan & Activate
  Fenn illustration: scanning QR with phone, ears perked up
  "Scan the QR code in your phone settings. Takes under 2 minutes."

Step 6: Travel & Stay Connected
  Fenn illustration: Fenn in different world cities
  "Switch on arrival. Enjoy local rates in 190+ countries."
```

Device-specific activation tabs: iPhone / Samsung / Other Android

---

### 4.5 Support Page (`/support`)

**Sections:**
1. **Live Chat** — Chat widget with Fenn avatar, powered by Crisp or Intercom (or custom)
2. **FAQ Accordion** — Categories: Getting Started / Payments / Activation / Technical / Billing
3. **Contact Form** — Name, email, issue type dropdown, message, attach screenshot
4. **Contact Info** — Email, WhatsApp, phone (office hours)
5. **Video Tutorials** — Embedded YouTube shorts for eSIM installation per device

**FAQ Categories & Sample Questions:**
```
Getting Started:
  - What is an eSIM?
  - Is my phone compatible?
  - What countries are covered?

Payments:
  - What payment methods do you accept?
  - Is my payment secure?
  - Can I get a refund?

Activation:
  - How do I install my eSIM on iPhone?
  - How do I install on Android / Samsung?
  - My QR code doesn't work — what do I do?

Technical:
  - Can I use 2 SIMs at the same time?
  - Will I lose my local number?
  - What speed can I expect?

Billing:
  - How do I get an invoice?
  - How do I top up my eSIM?
```

---

### 4.6 About Page (`/about`)

**Sections:**
1. **Hero:** Full-width Tunisian landscape image (Sahara meets Medina meets Sea)
2. **Our Story:** FENNEC's mission — Tunisia's first eSIM platform, powered by Tunisie Telecom
3. **Tunisie Telecom History:** Brief brand history, network coverage, reliability
4. **The Fennec Spirit:** Why the Fennec Fox represents the platform
5. **Team / Values:** (optional — traveler-focused company values)
6. **Press & Media:** Logos of any media coverage
7. **Contact:** Headquarters address, general inquiry email

---

### 4.7 Authentication Pages

**Login (`/login`):**
```
[FENNEC logo + Fenn waving]

  Welcome back, explorer! 🦊

  [Email input]
  [Password input]  [Show/Hide 👁]
  [Remember me ☐]  [Forgot password? →]

  [ Log In ]

  ── or continue with ──

  [ 🔵 Continue with Google ]
  [ 📘 Continue with Facebook ]  ← optional

  Don't have an account? [Sign up →]
```

Design: Full-page with a subtle animated Sahara/sand background on the right (desktop), warm card on white (or dark card on dark-bg) on the left.

**Register (`/register`):**
- First Name, Last Name
- Email
- Password + confirm
- Country of residence (select)
- Phone number (optional, for SMS eSIM delivery)
- Terms checkbox + Newsletter checkbox
- Same design language as login

---

### 4.8 User Dashboard (`/dashboard`)

**Overview tab:**
```
┌─────────────────────────────────────────────┐
│  Good morning, Yassine! 🦊                  │
│  [Quick stats row]                          │
│  Active eSIMs: 2  |  Total Spent: 59 TND   │
├───────────────────────────────────────────  ┤
│  Your Active eSIMs                          │
│  ┌──────────────────┐  ┌──────────────────┐ │
│  │ 🌍 Europe         │  │ 🌏 Asia          │ │
│  │ 3.2/5 GB used    │  │ 1.0/3 GB used   │ │
│  │ [████████░░] 64% │  │ [████░░░░░░] 33%│ │
│  │ Expires: 5 days  │  │ Expires: 12 days│ │
│  │ [Manage] [Top Up]│  │ [Manage] [Top Up]│ │
│  └──────────────────┘  └──────────────────┘ │
│                                             │
│  Recent Orders          [View All →]        │
│  ┌────────────────────────────────────────┐ │
│  │ #FN2026001 · Europe Explorer · 19.99TND│ │
│  │ 12 May 2026 · ✅ Activated            │ │
│  └────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

**eSIM Detail + QR Code modal:**
- Full-screen modal on mobile, large dialog on desktop
- QR code displayed prominently
- Download QR as PNG button
- Copy activation code button
- Installation instructions tabs (iPhone / Android / Samsung)
- Re-send to email button
- Fenn illustration: holding the phone showing QR

---

### 4.9 Checkout Flow (`/checkout`)

**4-step wizard with progress indicator:**

```
[Fenn at top] ●━━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━━○━━━━━━━━━━━━━━━━━○
              Review             Your Info          Payment           Done!

Step 1 — Plan Review
  - Plan summary card (name, data, duration, price)
  - Promo code input with apply button
  - Currency selector (TND / USD / EUR)
  - Order total breakdown (plan price, any discount, total)
  [ Continue → ]

Step 2 — Your Information
  - Email (pre-filled if logged in)
  - Full name
  - Phone number (optional, for SMS delivery)
  - "eSIM will be sent to this email" confirmation
  [ Continue → ]

Step 3 — Payment Method
  ┌────────────────────────────────────┐
  │ 💳 Bank Card (Visa / Mastercard)  │  ← expand to show card form
  ├────────────────────────────────────┤
  │ 📱 Flouci                 [POPULAR]│  ← redirect flow
  ├────────────────────────────────────┤
  │ 📞 Phone Credit (USSD)            │  ← show USSD code to dial
  ├────────────────────────────────────┤
  │ 💰 Kash                           │  ← Kash flow
  └────────────────────────────────────┘
  🔒 Secured by Tunisie Telecom · PCI DSS

Step 4 — Success 🎉
  [Fenn celebrating with confetti — big animated illustration]
  "Your eSIM is ready! 🦊"
  QR code visible immediately
  [ Download QR Code ]
  [ Go to My eSIMs ]
  [ Buy Another Plan ]
```

**Payment Method Implementations:**

**Bank Card:**
```
  Card Number: [____ ____ ____ ____]
  Name:        [_________________]
  Expiry:      [MM/YY]   CVV: [___]
  [ 💳 Pay 19.99 TND ]
  3D Secure handled automatically
```

**Flouci:**
```
  [Fenn holding Flouci phone illustration]
  Enter your Flouci phone number:
  [+216 __ ___  ___]
  [ Send Payment Request ]
  ↓
  "Check your Flouci app to confirm payment"
  [Polling spinner while waiting]
```

**USSD (Phone Credit):**
```
  [Fenn on vintage phone illustration]
  Dial this code from your Tunisie Telecom number:
  
  ┌─────────────────────────────────────┐
  │  *198*2026001234#                   │  ← big, copyable
  └─────────────────────────────────────┘
  
  [ 📋 Copy Code ]  [ 📞 Dial Now ]  ← "Dial Now" opens tel: link
  
  "After dialing, follow the on-screen menu to confirm.
   Your eSIM will be delivered automatically."
   
  [Waiting for confirmation... spinner]
```

**Kash:**
```
  [Kash logo + Fenn]
  Enter your Kash account phone:
  [+216 __ ___  ___]
  [ Pay with Kash ]
  → Redirect to Kash or deep-link
```

---

## 5. Mascot — Fenn

### Character Overview

**Name:** Fenn (short for Fennec)  
**Species:** Fennec Fox — Disney/Pixar CGI style  
**Personality:** Curious, warm, mischievous, helpful, proud to be Tunisian

### Physical Design

**Body Proportions (Pixar-style):**
- Head: Large (40% of total height), expressive
- Ears: Enormous, triangular, slightly transparent at tips — Fennec's signature
- Eyes: Very large, deep amber/warm brown with white highlights and reflections
- Nose: Small, dark, cute
- Body: Small compared to head, round, soft
- Tail: Fluffy, white-tipped, often curled or expressive
- Paws: Small, round, with tiny claws
- Underbelly: Cream/white fur, distinct from the warm sand-gold body

**Colors:**
```
Body fur:    #E8B96A  (warm sand gold)
Ear inner:   #FFD4A8  (lighter, pinkish)
Ear tips:    #C4956A  (slightly darker)
Underbelly:  #FFF8EC  (cream white)
Eyes:        #8B4513  (warm brown) with #FFD700 highlights
Nose:        #3D1C0A  (dark brown)
Tail tip:    #FFFAF0  (near white)
Nose pad:    #D4846A  (warm pink-brown)
```

**Accessories (rotates by context):**
- Tiny backpack (travel scenes)
- Small Tunisian flag bandana around neck (brand scenes)
- Aviator goggles pushed up on forehead (speed/tech scenes)
- Small golden crescent earring (Tunisian cultural touch)
- Tiny pilot scarf when flying

### Expression Library

| State | Eyes | Ears | Mouth | Tail | Usage |
|-------|------|------|-------|------|-------|
| Happy/Default | Wide, bright | Perked forward | Big smile | Up, wagging | Most UI states |
| Excited | Stars/sparkles | Straight up | Open wide | Rapid wag | Celebration, success |
| Thinking | One squinted | One forward, one back | Slight pout | Curled around body | Loading states |
| Surprised | Huge circles | Straight up stiff | O-shape | Puffed | Errors, alerts |
| Sad/Sorry | Drooped | Down | Small frown | Down between legs | Error pages |
| Mischievous | One wink | Asymmetric | Side smile | S-curve swish | Fun moments |
| Confident | Half-lidded cool | Slightly back | Smirk | High confident | Marketing |
| Sleeping | Closed Zs | Flat back | Tiny smile | Wrapped around | Offline states |

### Pose Library

1. **Standing Proud** — Hands on hips, ears high, looking at horizon → Hero section
2. **Flying/Leaping** — Ears as wings, joyful expression → Page transitions, loading
3. **Pointing** — One paw pointing toward CTA or content → Tutorial tooltips
4. **Holding Phone** — Showing QR code → eSIM delivery success
5. **On Sand Dune** — Sitting, looking at the world below → Hero illustration
6. **With Luggage** — Rolling suitcase, passport in paw → Plan pages
7. **Celebrating** — Jumping, confetti around → Payment success
8. **Scanning QR** — Eyes close to phone scanning → Activation instructions
9. **Sleeping on Cloud** — Floating, peaceful → Empty state / no eSIMs
10. **Waving** — Friendly wave toward user → Login/Register pages
11. **Thinking** — Chin resting on paw, floating thought bubble → FAQ / support
12. **Night Desert** — Sitting under stars in dark mode → Dark mode toggle

### Fenn in the UI

**Loading Screen:**
```
[Fenn spinning/running in place with tiny speed lines]
"Fetching the best plans for your adventure..."
```

**Empty States:**
```
[Fenn sleeping on a tiny sand dune]
"No eSIMs yet. Time to explore!"
[ Browse Plans ]
```

**Error State (404):**
```
[Fenn looking confused, ears flopped different directions]
"Hmm... this page got lost in the Sahara."
[ Go Back Home ]
```

**First Login (Welcome):**
```
[Fenn waving excitedly]
"Marhba! Welcome to FENNEC, [Name]! 🦊"
"Ready for your next adventure?"
```

**Payment Success:**
```
[Fenn jumping, confetti in Tunisian flag colors, stars everywhere]
"Mabrouk! Your eSIM is ready! 🎉"
```

**Support Chat Widget:**
- Fenn's head as the chat bubble trigger (bottom-right corner)
- Bounces gently to draw attention
- On open: "Aslema! How can I help you today?"

---

## 6. Authentication & Roles

### Auth Flow

```
Registration:
  email → verify email → complete profile → dashboard

Login:
  email + password → dashboard
  OR: Google OAuth → dashboard

Password Reset:
  email → reset link (expires 1 hour) → new password → login

Session Management:
  JWT access token (15min) + refresh token (30 days)
  Stored in httpOnly cookies (not localStorage)
  Auto-refresh on expiry
```

### Route Guards

```typescript
// Three guard levels:

<PublicRoute>           // Anyone, redirect if already logged in
  <Login />

<ProtectedRoute>        // Must be logged in (any role)
  <Dashboard />

<AdminRoute role="plan_manager">  // Must have specific role
  <PlansAdmin />
```

### Profile Page (`/dashboard/profile`)

- Avatar upload (cropper included)
- First name, last name, email
- Change password section
- Phone number (for SMS delivery)
- Country of residence
- Language preference (saved to account)
- Theme preference (saved to account)
- Notification settings (email / SMS toggles)
- Danger zone: Delete account

---

## 7. Admin Dashboard

### Overview Dashboard (`/admin`)

**KPI Cards Row:**
```
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Total Revenue│ │ Active eSIMs │ │ New Users    │ │ Orders Today │
│ 142,300 TND  │ │ 3,841        │ │ 127 this wk  │ │ 43           │
│ ↑ 12% MoM   │ │ ↑ 8% MoM    │ │ ↑ 21% MoM   │ │ ↑ 5% DoD    │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

**Charts Section:**
- Revenue over time (line chart, 7d/30d/90d/1y toggle)
- Orders by plan (donut chart)
- Users by country (bar chart)
- Payment method distribution (pie chart)
- Revenue by payment method (stacked bar)

**Recent Activity Feed:**
- Last 10 orders with status
- Last 5 failed payments
- Newly registered users

**Alerts Section:**
- Plans running out of stock (if limited)
- Unusual activity flags
- Support tickets unresolved > 24h

### Plan Management (`/admin/plans`)

**Plan table columns:**
`ID | Name | Region | Data | Duration | Price (TND) | Orders | Status | Actions`

**Create/Edit Plan Form:**
```
Plan Name:          [___________________]
Region:             [Europe ▼]
Countries Covered:  [Multi-select picker]
Data Allowance:     [5] [GB ▼]
Validity:           [30] [Days ▼]
Speed:              [4G ▼] / [5G ▼]
Includes Calls:     [Yes ▼]  Minutes: [Unlimited / ___ min]
Includes SMS:       [Yes ▼]
Price (TND):        [19.99]
Price (USD):        [5.80]  ← auto-calculated or manual
Price (EUR):        [5.40]
Status:             [Active ▼]
Badge Label:        [🔥 Hot / ⭐ Popular / 🆕 New / empty]
Featured:           [✓ Show on homepage]
Sort Order:         [1]
Description:        [Rich text editor]
```

### Order Management (`/admin/orders`)

**Order table:**
`Order ID | User | Plan | Amount | Payment Method | Status | Date | Actions`

**Order statuses:** `pending` | `paid` | `provisioning` | `active` | `failed` | `refunded`

**Order detail view:**
- Full order info
- User info (linked)
- eSIM provisioning status
- Payment gateway response
- Timeline of status changes
- Actions: Refund / Re-provision / Cancel / Add note

### User Management (`/admin/users`)

**User table:**
`ID | Name | Email | Country | eSIMs | Spent | Registered | Status | Role | Actions`

**User detail view:**
- Profile summary
- All orders and eSIMs
- Payment history
- Support tickets
- Role assignment
- Account actions (suspend, reset password, delete)

### Staff Management (`/admin/staff`)

**Staff table:**
`ID | Name | Email | Role | Last Active | Status | Actions`

**Create Staff Account:**
- Email invite flow
- Role assignment (select from role list)
- Permissions preview (what this role can see/do)
- Expires: optional link expiry

**Roles editor:**
- Visual permission matrix
- Toggle permissions per role
- Super admin cannot be demoted except by another super admin

### Analytics (`/admin/analytics`)

Deep analytics section:
- Revenue cohort analysis
- Conversion funnel (landing → plan → checkout → payment → eSIM activated)
- Geographic breakdown (users by country on choropleth map)
- Plan popularity trends
- Payment method trends
- Churn / re-purchase rate
- Average order value over time
- Support ticket volume by category

### Promotions (`/admin/promotions`)

- Create/edit promo codes
  - Fixed discount (e.g. -5 TND)
  - Percentage discount (e.g. -15%)
  - Free plan upgrade (bump to next tier)
  - Single use or multi-use (max uses limit)
  - Expiry date
  - Applicable plans (all or specific)
- Bulk coupon generation (CSV export)
- Performance stats per code

---

## 8. Payment Integration

### 8.1 Architecture

All payment flows follow this pattern:
```
Frontend → FENNEC API → Payment Gateway → Webhook → FENNEC API → Provision eSIM
```

Never process payments directly on the frontend. All sensitive operations go through the backend.

### 8.2 Bank Card — Konnect or CMI

**Recommended Tunisian gateway:** Konnect (konnect.network) or CMI (Centre Monétique Interbancaire)

```typescript
// Frontend: collect card data via hosted iframe (PCI compliant)
// NEVER handle raw card numbers in your own JS

const initiateCardPayment = async (orderId: string, amount: number) => {
  const { paymentUrl } = await api.post('/payments/card/initiate', {
    orderId,
    amount,
    currency: 'TND',
    returnUrl: `${APP_URL}/checkout/success`,
    failUrl: `${APP_URL}/checkout/failed`,
  });
  window.location.href = paymentUrl; // redirect to hosted page
};
```

**Flow:**
1. User taps "Pay"
2. Frontend calls API to create payment intent
3. API returns hosted payment URL (from Konnect/CMI)
4. User completes payment on hosted page
5. Gateway redirects to `returnUrl` with transaction ID
6. Backend webhook confirms payment
7. eSIM provisioned, user notified

### 8.3 Flouci

**Flouci API** (flouci.com) — Tunisia's leading mobile wallet

```typescript
// Backend creates Flouci payment link
POST https://developers.flouci.com/api/generate_payment
{
  "app_token": "YOUR_APP_TOKEN",
  "app_secret": "YOUR_SECRET",
  "amount": 1999,           // in millimes (TND × 1000)
  "accept_card": "false",
  "session_timeout_secs": 1200,
  "success_link": "https://fennec.tn/checkout/success",
  "fail_link": "https://fennec.tn/checkout/failed",
  "developer_tracking_id": "ORDER_ID"
}

// Response: { "result": { "link": "https://flouci.app/pay/..." } }
// Redirect user to link
// Verify payment via webhook or polling
```

**UI Flow:**
1. User enters Flouci phone number
2. Backend creates payment link
3. Deep link opens Flouci app (mobile) or redirects to web
4. User confirms in Flouci
5. Backend receives webhook, provisions eSIM

### 8.4 USSD Phone Credit

Tunisie Telecom-specific flow using their internal USSD infrastructure:

```
USSD flow overview:
1. FENNEC API generates a unique reference code
2. Display code to user: *198*{AMOUNT}*{REF_CODE}#
3. User dials from their TT number
4. TT USSD gateway charges the balance
5. TT sends confirmation callback to FENNEC API
6. FENNEC marks payment as confirmed, provisions eSIM

UI states:
  [showing code] → [waiting for confirmation (polling 5s)] → [confirmed] / [timeout after 10min]
```

**Important:** This requires direct integration with Tunisie Telecom's internal billing API. Mark as "Requires TT internal API credentials" in the codebase.

### 8.5 Kash

**Kash** (kash.tn) — Tunisian digital wallet:

```typescript
// Similar to Flouci — hosted redirect flow
POST https://api.kash.tn/v1/payments
{
  "merchantId": "YOUR_MERCHANT_ID",
  "amount": 19.99,
  "currency": "TND",
  "orderId": "FN2026001",
  "successUrl": "https://fennec.tn/checkout/success",
  "failUrl": "https://fennec.tn/checkout/failed"
}
```

### 8.6 Payment States

```typescript
type PaymentStatus =
  | 'idle'           // not started
  | 'initiating'     // calling API to create intent
  | 'redirecting'    // going to payment page
  | 'waiting'        // USSD waiting / Flouci app opened
  | 'confirming'     // webhook received, processing
  | 'success'        // confirmed
  | 'failed'         // declined/error
  | 'cancelled'      // user cancelled
  | 'refunded';      // refunded by admin
```

---

## 9. eSIM Provisioning Flow

### Partners to Integrate

Choose one of the following eSIM aggregator APIs:

| Provider | Coverage | API Quality | Notes |
|----------|----------|-------------|-------|
| **Airalo** | 190+ countries | Excellent | Most popular, reseller API available |
| **eSIM Go** | 160+ countries | Good | European-focused, B2B API |
| **Holafly** | 150+ countries | Good | Data-only plans |
| **Celitech** | 100+ countries | Excellent | Developer-friendly REST API |
| **SimLocal** | 130+ countries | Good | Tunisian-friendly partnership |

**Recommended:** Start with **Airalo** reseller API or **Celitech** for developer experience.

### Provisioning Steps

```
1. Payment confirmed (webhook received)
   ↓
2. FENNEC API calls eSIM provider API
   POST /orders { iccid/plan_id, quantity: 1 }
   ↓
3. Provider returns:
   - ICCID (unique eSIM identifier)
   - QR code image (base64 or URL)
   - Activation code (manual entry alternative)
   - SM-DP+ address (server address for eSIM download)
   ↓
4. FENNEC stores eSIM record in DB
   ↓
5. Send email with QR code (SendGrid / Mailjet)
   ↓
6. Update order status: provisioning → active
   ↓
7. User sees QR code in dashboard + success screen
```

### eSIM Data Model

```typescript
interface ESIM {
  id: string;
  userId: string;
  orderId: string;
  planId: string;

  // Provider info
  provider: 'airalo' | 'celitech' | 'esimgo';
  providerOrderId: string;
  iccid: string;
  activationCode: string;     // LPA string: LPA:1$server$code
  smdpAddress: string;        // SM-DP+ server
  qrCodeImageUrl: string;     // URL to QR image

  // Status
  status: 'pending' | 'active' | 'expired' | 'depleted' | 'error';
  dataUsed: number;           // in MB
  dataTotal: number;          // in MB
  expiresAt: Date;

  // Metadata
  planName: string;
  countries: string[];
  createdAt: Date;
  activatedAt?: Date;
}
```

---

## 10. Internationalization

### Languages

| Language | Code | Direction | Font Override |
|----------|------|-----------|--------------|
| English | `en` | LTR | None — default |
| French | `fr` | LTR | None — default |
| Arabic | `ar` | RTL | `Noto Kufi Arabic` replaces display font |

### RTL Handling

```typescript
// In App.tsx
const { language } = useLanguage();

useEffect(() => {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
}, [language]);
```

```css
/* CSS logical properties throughout — never use left/right */
/* Use: margin-inline-start instead of margin-left */
/* Use: padding-inline-end instead of padding-right */
/* Use: border-inline-start instead of border-left */

/* Tailwind: use ms-* / me-* (margin-start / margin-end) */
/* NOT ml-* / mr-* */
```

### Translation Structure

```
src/i18n/
  locales/
    en.json
    fr.json
    ar.json
  index.ts         ← i18next configuration
  hooks/
    useTranslation.ts

en.json (partial example):
{
  "nav": {
    "plans": "Plans",
    "howItWorks": "How It Works",
    "support": "Support",
    "about": "About Us",
    "login": "Log In",
    "signup": "Sign Up"
  },
  "hero": {
    "headline": "The Desert Knows No Borders.",
    "subheadline": "Tunisia's first eSIM for travelers.",
    "cta": "Get Your eSIM",
    "secondaryCta": "See Coverage"
  },
  "fenn": {
    "loading": "Finding the best plans...",
    "success": "Mabrouk! Your eSIM is ready!",
    "empty": "No eSIMs yet. Time to explore!",
    "error404": "Hmm... this page got lost in the Sahara.",
    "welcome": "Marhba! Welcome to FENNEC!"
  }
}
```

### Language Switcher Component

```
[🌐 EN ▼]  →  dropdown:
  ✓ English
    Français
    العربية
```

- Saves preference to localStorage and to user profile (if logged in)
- Instant switch without page reload
- Flag icons optional (flags can be controversial in the MENA region — consider text-only)

---

## 11. Dark / Light Mode

### Theme Toggle

```typescript
type Theme = 'light' | 'dark' | 'system';

// Stored in: localStorage + user profile (sync on login)
// Applied via: <html data-theme="dark"> or Tailwind darkMode: 'class'
// Toggle: in nav (☀️/🌙) and in profile settings
```

### Design Philosophy

**Light Mode — "Golden Hour Desert"**
- Warm off-white backgrounds, like medina whitewashed walls
- Warm sand card backgrounds
- Gold accents that pop on warm neutrals
- Blue sea accents for CTAs and links
- Feels like Sidi Bou Said at midday

**Dark Mode — "Desert Night Sky"**
- Deep, warm near-blacks (not cold gray!)
- Fenn gets a moonlit version — same character, different lighting
- Stars appear in the background (subtle CSS animation)
- Gold accents glow more intensely
- Blue sea becomes deeper navy
- Arabesque patterns become slightly more visible (lighter on dark)
- Feels like sleeping under the Sahara stars at 2am

**Fenn reacts to theme change:**
- On switching to dark: Fenn yawns, puts on tiny sleeping cap, then winks
- On switching to light: Fenn wakes up stretching, ears perk up

---

## 12. PWA & Mobile

### PWA Config (`public/manifest.json`)

```json
{
  "name": "FENNEC — eSIM by Tunisie Telecom",
  "short_name": "FENNEC",
  "description": "Tunisia's first eSIM for travelers",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#FBF7F0",
  "theme_color": "#FFB800",
  "orientation": "portrait-primary",
  "icons": [
    { "src": "/icons/fenn-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/fenn-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/fenn-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### Mobile-Specific UX Rules

**Navigation:**
- Bottom navigation bar on mobile (5 tabs: Home / Plans / My eSIMs / Support / Profile)
- Top navbar on desktop
- Bottom sheet modals (not center modals) on mobile
- Sticky "Buy" button at bottom of plan detail on mobile

**Touch:**
- Minimum tap target: 48×48px
- Swipeable plan cards (Embla Carousel)
- Pull-to-refresh on dashboard
- Horizontal scroll for plan category pills
- Haptic feedback via Vibration API on key actions

**Forms:**
- `inputmode="numeric"` on card/phone fields
- No auto-zoom (`font-size: 16px` on all inputs)
- Proper `autocomplete` attributes on all fields
- Floating label pattern (Tunisian-styled)

**Performance Targets:**
- FCP < 1.5s on 4G mobile
- LCP < 2.5s
- CLS < 0.1
- Lighthouse score: 90+ on all categories

---

## 13. Tech Stack & File Structure

### Dependencies

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.23.0",
    "typescript": "^5.4.0",

    // State & Data
    "@tanstack/react-query": "^5.40.0",
    "zustand": "^4.5.0",
    "axios": "^1.7.0",

    // UI Components
    "@radix-ui/react-*": "latest",     // headless primitives
    "tailwindcss": "^3.4.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "class-variance-authority": "^0.7.0",

    // Animation
    "framer-motion": "^11.2.0",
    "lottie-react": "^2.4.0",

    // Forms
    "react-hook-form": "^7.52.0",
    "zod": "^3.23.0",
    "@hookform/resolvers": "^3.6.0",

    // i18n
    "i18next": "^23.11.0",
    "react-i18next": "^14.1.0",

    // Charts (admin)
    "recharts": "^2.12.0",

    // Maps
    "react-simple-maps": "^3.0.0",

    // QR Code
    "qrcode.react": "^3.1.0",

    // Carousel
    "embla-carousel-react": "^8.1.0",

    // Date
    "date-fns": "^3.6.0",

    // Toast
    "sonner": "^1.5.0"
  }
}
```

### File Structure

```
fennec/
├── public/
│   ├── manifest.json
│   ├── robots.txt
│   ├── icons/
│   │   ├── fenn-192.png
│   │   ├── fenn-512.png
│   │   └── fenn-maskable-512.png
│   └── fonts/                         ← self-host for performance
│       ├── SourGummy-*.woff2
│       ├── CabinetGrotesk-*.woff2
│       ├── PlusJakartaSans-*.woff2
│       └── NotoKufiArabic-*.woff2
│
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── vite-env.d.ts
│   │
│   ├── assets/
│   │   ├── illustrations/             ← Fenn poses (SVG)
│   │   │   ├── fenn-hero.svg
│   │   │   ├── fenn-celebrating.svg
│   │   │   ├── fenn-loading.svg
│   │   │   ├── fenn-empty.svg
│   │   │   ├── fenn-error404.svg
│   │   │   ├── fenn-with-phone.svg
│   │   │   ├── fenn-sleeping.svg
│   │   │   └── fenn-waving.svg
│   │   ├── animations/                ← Lottie JSON
│   │   │   ├── fenn-celebrate.json
│   │   │   ├── fenn-loading.json
│   │   │   └── sand-particles.json
│   │   ├── backgrounds/
│   │   │   ├── sahara-dunes.svg
│   │   │   ├── arabesque-pattern.svg
│   │   │   └── mediterranean-wave.svg
│   │   └── logo/
│   │       ├── fennec-logo.svg
│   │       ├── fennec-logo-dark.svg
│   │       └── fennec-symbol.svg
│   │
│   ├── components/
│   │   ├── ui/                        ← shadcn-style base components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Dialog.tsx
│   │   │   ├── BottomSheet.tsx
│   │   │   ├── Accordion.tsx
│   │   │   ├── Tabs.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Slider.tsx
│   │   │   ├── Toggle.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   └── Progress.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx             ← desktop top nav
│   │   │   ├── MobileHeader.tsx       ← mobile top bar
│   │   │   ├── BottomNav.tsx          ← mobile bottom nav (5 tabs)
│   │   │   ├── Footer.tsx
│   │   │   ├── AdminSidebar.tsx
│   │   │   ├── AdminHeader.tsx
│   │   │   └── PageWrapper.tsx        ← applies bg, padding, etc.
│   │   │
│   │   ├── fenn/                      ← Mascot components
│   │   │   ├── FennIllustration.tsx   ← displays a named pose
│   │   │   ├── FennLoader.tsx         ← loading state with Fenn
│   │   │   ├── FennEmptyState.tsx
│   │   │   ├── FennSpeechBubble.tsx
│   │   │   ├── FennCelebration.tsx
│   │   │   └── FennSupportWidget.tsx  ← chat bubble trigger
│   │   │
│   │   ├── plans/
│   │   │   ├── PlanCard.tsx
│   │   │   ├── PlanCardSkeleton.tsx
│   │   │   ├── PlanGrid.tsx
│   │   │   ├── PlanCarousel.tsx       ← swipeable (Embla)
│   │   │   ├── PlanFilters.tsx
│   │   │   ├── PlanFilterSheet.tsx    ← mobile bottom sheet
│   │   │   ├── PlanBadge.tsx          ← Hot / Popular / New
│   │   │   ├── CountryPicker.tsx
│   │   │   └── CoverageMap.tsx        ← react-simple-maps
│   │   │
│   │   ├── checkout/
│   │   │   ├── CheckoutWizard.tsx
│   │   │   ├── StepIndicator.tsx
│   │   │   ├── OrderSummary.tsx
│   │   │   ├── PromoCodeInput.tsx
│   │   │   ├── PaymentMethodSelector.tsx
│   │   │   ├── payments/
│   │   │   │   ├── CardPaymentForm.tsx
│   │   │   │   ├── FlouciPayment.tsx
│   │   │   │   ├── USSDPayment.tsx
│   │   │   │   └── KashPayment.tsx
│   │   │   └── CheckoutSuccess.tsx    ← Fenn celebrating + QR
│   │   │
│   │   ├── esim/
│   │   │   ├── ESIMCard.tsx           ← card in dashboard
│   │   │   ├── ESIMDetailModal.tsx    ← QR code + info
│   │   │   ├── QRCodeDisplay.tsx
│   │   │   ├── DataUsageBar.tsx
│   │   │   ├── ActivationSteps.tsx
│   │   │   └── DeviceTabs.tsx         ← iPhone/Samsung/Android
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   ├── SocialLoginButtons.tsx
│   │   │   └── AuthBackground.tsx     ← Sahara animated bg
│   │   │
│   │   └── sections/                  ← Landing page sections
│   │       ├── HeroSection.tsx
│   │       ├── FeaturedPlans.tsx
│   │       ├── HowItWorksSection.tsx
│   │       ├── WhyFennecSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── TunisiaSection.tsx
│   │       └── FAQSection.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Plans.tsx
│   │   ├── PlanDetail.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Support.tsx
│   │   ├── About.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── ForgotPassword.tsx
│   │   ├── NotFound.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MyESIMs.tsx
│   │   │   ├── ESIMDetail.tsx
│   │   │   ├── Orders.tsx
│   │   │   └── Profile.tsx
│   │   │
│   │   └── admin/
│   │       ├── AdminDashboard.tsx
│   │       ├── AdminPlans.tsx
│   │       ├── AdminOrders.tsx
│   │       ├── AdminUsers.tsx
│   │       ├── AdminESIMs.tsx
│   │       ├── AdminPayments.tsx
│   │       ├── AdminAnalytics.tsx
│   │       ├── AdminStaff.tsx
│   │       ├── AdminPromotions.tsx
│   │       └── AdminSettings.tsx
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useTheme.ts
│   │   ├── useLanguage.ts
│   │   ├── useCart.ts
│   │   ├── useScrollDirection.ts
│   │   ├── useBottomSheet.ts
│   │   ├── useSwipe.ts
│   │   ├── useHaptics.ts
│   │   └── useMediaQuery.ts
│   │
│   ├── stores/                        ← Zustand stores
│   │   ├── authStore.ts
│   │   ├── cartStore.ts
│   │   ├── themeStore.ts
│   │   └── languageStore.ts
│   │
│   ├── services/                      ← API layer
│   │   ├── api.ts                     ← axios instance + interceptors
│   │   ├── auth.service.ts
│   │   ├── plans.service.ts
│   │   ├── orders.service.ts
│   │   ├── payments.service.ts
│   │   ├── esim.service.ts
│   │   ├── users.service.ts
│   │   └── admin.service.ts
│   │
│   ├── types/
│   │   ├── plan.ts
│   │   ├── order.ts
│   │   ├── payment.ts
│   │   ├── esim.ts
│   │   ├── user.ts
│   │   ├── admin.ts
│   │   └── api.ts
│   │
│   ├── utils/
│   │   ├── currency.ts                ← format TND/USD/EUR
│   │   ├── date.ts                    ← format dates (per locale)
│   │   ├── validation.ts              ← zod schemas
│   │   ├── cn.ts                      ← clsx + twMerge
│   │   ├── haptics.ts
│   │   └── analytics.ts
│   │
│   ├── i18n/
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── en.json
│   │       ├── fr.json
│   │       └── ar.json
│   │
│   └── styles/
│       ├── globals.css                ← CSS vars, base styles
│       ├── fonts.css                  ← @font-face declarations
│       └── animations.css             ← custom keyframes
│
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
├── index.html
└── README.md
```

---

## 14. API Endpoints

### Base URL: `https://api.fennec.tn/v1`

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Create account | — |
| POST | `/auth/login` | Login | — |
| POST | `/auth/logout` | Logout | ✓ |
| POST | `/auth/refresh` | Refresh token | — |
| POST | `/auth/forgot-password` | Send reset email | — |
| POST | `/auth/reset-password` | Reset with token | — |
| POST | `/auth/google` | Google OAuth | — |
| GET | `/auth/me` | Get current user | ✓ |

### Plans
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/plans` | List plans (with filters) | — |
| GET | `/plans/featured` | Homepage featured plans | — |
| GET | `/plans/:id` | Plan detail | — |
| GET | `/plans/regions` | List of available regions | — |
| POST | `/plans` | Create plan | Admin |
| PUT | `/plans/:id` | Update plan | Admin |
| DELETE | `/plans/:id` | Delete plan | Admin |
| PATCH | `/plans/:id/status` | Toggle active/inactive | Admin |

### Orders
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/orders` | Create order | ✓ |
| GET | `/orders/:id` | Get order | ✓ |
| GET | `/orders/my` | User's orders | ✓ |
| GET | `/orders` | All orders (paginated) | Admin |
| PATCH | `/orders/:id/status` | Update status | Admin |
| POST | `/orders/:id/refund` | Process refund | Admin |

### Payments
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/payments/card/initiate` | Start card payment | ✓ |
| POST | `/payments/flouci/initiate` | Start Flouci payment | ✓ |
| POST | `/payments/ussd/initiate` | Generate USSD code | ✓ |
| POST | `/payments/ussd/verify` | Check USSD status | ✓ |
| POST | `/payments/kash/initiate` | Start Kash payment | ✓ |
| GET | `/payments/:id/status` | Check payment status | ✓ |
| POST | `/payments/webhook/card` | Card webhook | Internal |
| POST | `/payments/webhook/flouci` | Flouci webhook | Internal |
| POST | `/payments/webhook/ussd` | USSD callback | Internal |

### eSIMs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/esims/my` | User's eSIMs | ✓ |
| GET | `/esims/:id` | eSIM detail + QR | ✓ |
| POST | `/esims/:id/resend-email` | Resend eSIM to email | ✓ |
| GET | `/esims/:id/usage` | Current data usage | ✓ |
| POST | `/esims/:id/topup` | Top up eSIM | ✓ |
| GET | `/esims` | All eSIMs | Admin |
| POST | `/esims/:id/reprovision` | Re-provision failed | Admin |

### Users (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/users` | List users |
| GET | `/admin/users/:id` | User detail |
| PATCH | `/admin/users/:id/role` | Update role |
| PATCH | `/admin/users/:id/status` | Suspend/activate |
| GET | `/admin/stats` | KPI dashboard data |
| GET | `/admin/analytics` | Analytics data |

### Promotions
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/promos/validate` | Validate promo code | ✓ |
| GET | `/admin/promos` | List all promos | Admin |
| POST | `/admin/promos` | Create promo | Admin |
| PUT | `/admin/promos/:id` | Update promo | Admin |
| DELETE | `/admin/promos/:id` | Delete promo | Admin |

---

## 15. Development Phases

### Phase 0 — Design Assets (Week 1)
**Deliverables before first line of code:**
- [ ] Fenn character design finalized (Pixar-style, SVG format)
- [ ] All Fenn poses created: hero, loading, celebrating, empty, error, waving, sleeping
- [ ] Logo + wordmark finalized
- [ ] Color system in Figma (light + dark tokens)
- [ ] Typography set up and fonts self-hosted
- [ ] Arabesque pattern + sand dune SVG backgrounds created
- [ ] App icon variants (iOS, Android, maskable)
- [ ] Figma design file structure set up
- [ ] Design review sign-off

### Phase 1 — Foundation (Week 2)
- [ ] Vite + React + TypeScript setup
- [ ] Tailwind CSS config with full design tokens
- [ ] CSS variables for light/dark themes
- [ ] Font loading + optimization
- [ ] Directory structure as defined above
- [ ] ESLint + Prettier config
- [ ] Path aliases (`@/components/...`)
- [ ] React Router setup (all routes defined)
- [ ] `i18next` setup (EN / FR / AR) + RTL detection
- [ ] `zustand` stores: auth, theme, language, cart
- [ ] `react-query` setup with API base client
- [ ] Base UI components: Button, Input, Card, Badge, Dialog, BottomSheet, Skeleton
- [ ] Navbar (desktop) + MobileHeader + BottomNav
- [ ] Footer
- [ ] PageWrapper with background textures
- [ ] Dark/light mode toggle (works and persists)
- [ ] Language switcher (works and persists, RTL switches)

### Phase 2 — Landing Page (Week 3)
- [ ] HeroSection with Fenn illustration + animations
- [ ] Sand dune SVG wave section dividers
- [ ] FeaturedPlans section (using mock data)
- [ ] HowItWorksSection (3 steps, animated)
- [ ] WhyFennecSection (4 trust pillars)
- [ ] TestimonialsSection (swipeable on mobile)
- [ ] TunisiaSection (about TT + FENNEC)
- [ ] FAQSection (accordion)
- [ ] Full mobile responsiveness audit
- [ ] Scroll animations (Framer Motion)
- [ ] Arabesque decorative borders on key sections

### Phase 3 — Plans & Auth (Week 4)
- [ ] Plans page (grid + all filters working)
- [ ] PlanCard with hover states and Fenn peek
- [ ] PlanFilters (desktop sidebar + mobile bottom sheet)
- [ ] PlanDetail page (coverage map + sticky buy bar)
- [ ] Login page (with animated Sahara bg)
- [ ] Register page
- [ ] Forgot password page
- [ ] Auth guards (ProtectedRoute, AdminRoute)
- [ ] Google OAuth integration
- [ ] JWT token handling + auto-refresh
- [ ] Session persistence

### Phase 4 — Checkout & Payments (Week 5–6)
- [ ] CheckoutWizard (4 steps, progress indicator)
- [ ] Step 1: Order review + promo code
- [ ] Step 2: User information form
- [ ] Step 3: PaymentMethodSelector
- [ ] CardPaymentForm (with hosted iframe / Konnect)
- [ ] FlouciPayment flow (with polling)
- [ ] USSDPayment flow (display code + polling)
- [ ] KashPayment flow
- [ ] Payment status handling (success / failed / cancelled)
- [ ] CheckoutSuccess with Fenn celebration + QR code
- [ ] Payment webhook endpoints (backend)
- [ ] Order creation + status machine
- [ ] Email delivery integration (SendGrid)

### Phase 5 — eSIM & User Dashboard (Week 7)
- [ ] eSIM provisioning (Airalo / Celitech API)
- [ ] ESIMCard component (with usage bar + expiry countdown)
- [ ] ESIMDetailModal (QR code full view)
- [ ] QRCodeDisplay (download as PNG)
- [ ] ActivationSteps (per device type)
- [ ] User Dashboard overview
- [ ] My eSIMs list
- [ ] Order history
- [ ] Profile page (all settings)
- [ ] Top-up flow
- [ ] Re-send email / resend QR

### Phase 6 — Admin Dashboard (Week 8–9)
- [ ] Admin layout (sidebar + header)
- [ ] Admin role-based access control
- [ ] AdminDashboard (KPIs + charts)
- [ ] Plan management (CRUD with form validation)
- [ ] Order management (table + detail + status updates)
- [ ] User management (table + detail + role editor)
- [ ] eSIM management
- [ ] Payment transaction log
- [ ] Analytics page (all charts)
- [ ] Staff management + invite flow
- [ ] Promotions management
- [ ] App settings

### Phase 7 — Polish & Performance (Week 10)
- [ ] Full Lottie animations for Fenn (loading, celebration)
- [ ] All micro-interactions audited and refined
- [ ] Dark mode final pass (every page + component)
- [ ] Arabic RTL final pass (every page + component)
- [ ] Mobile responsiveness final audit (320px to 1440px)
- [ ] Lighthouse audit (target: 90+ all categories)
- [ ] Image optimization (WebP, lazy loading, responsive srcset)
- [ ] Font subsetting for Arabic (reduce payload)
- [ ] Service worker + offline caching
- [ ] PWA install prompt (custom with Fenn)
- [ ] Error boundaries on all major sections
- [ ] Loading skeleton screens everywhere

### Phase 8 — Testing & QA (Week 11)
- [ ] Cross-device testing (iPhone 14, Samsung Galaxy, Pixel)
- [ ] Cross-browser (Chrome, Safari, Firefox, Samsung Browser)
- [ ] Full checkout flow end-to-end (all 4 payment methods)
- [ ] eSIM provisioning end-to-end
- [ ] Admin all roles tested
- [ ] Arabic + French + English translations 100% complete
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Security review (XSS, CSRF, injection)
- [ ] Load testing (concurrent users)
- [ ] Bug fixing sprint

### Phase 9 — Launch (Week 12)
- [ ] Staging environment final sign-off
- [ ] Production deployment (Vercel / Netlify recommended)
- [ ] CDN for assets
- [ ] Domain: esim.tunisietelecom.tn or fennec.tn
- [ ] SSL certificate
- [ ] Analytics active (GA4 + Hotjar)
- [ ] Error tracking active (Sentry)
- [ ] Monitoring (uptime alerts)
- [ ] Smoke test all critical flows in production
- [ ] Soft launch (limited users)
- [ ] 🚀 **FULL LAUNCH**

---

## 16. Definition of Done

### For every page/feature:
- [ ] Renders correctly on mobile (375px iPhone SE) and desktop (1440px)
- [ ] Works in Light mode and Dark mode
- [ ] Works in English, French, and Arabic (with proper RTL in AR)
- [ ] All text is translated (no hardcoded strings)
- [ ] Loading state with Fenn skeleton or loader
- [ ] Empty state with Fenn illustration
- [ ] Error state handled (Fenn sorry face + retry)
- [ ] Accessible: keyboard-navigable, proper aria-labels, color contrast
- [ ] Touch targets ≥ 48×48px on mobile
- [ ] No console errors or warnings
- [ ] TypeScript: no `any` types in new code
- [ ] Reviewed against this document

### Critical paths that must work perfectly:
1. ✅ Browse plans → buy → pay (all 4 methods) → receive QR code
2. ✅ Register → login → view dashboard → download QR
3. ✅ Admin login → manage plans → view analytics
4. ✅ Dark mode toggle → persists → all pages look great
5. ✅ Language switch to Arabic → RTL layout → all text translated

---

## Environment Variables

```bash
# .env.example

# App
VITE_APP_NAME=FENNEC
VITE_APP_URL=https://fennec.tn
VITE_API_URL=https://api.fennec.tn/v1

# Auth
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# Payments
VITE_KONNECT_PUBLIC_KEY=your-konnect-key
VITE_FLOUCI_APP_TOKEN=your-flouci-token
VITE_KASH_MERCHANT_ID=your-kash-id

# eSIM Provider
VITE_ESIM_PROVIDER=airalo               # or celitech
VITE_ESIM_PROVIDER_PUBLIC_KEY=...

# Analytics
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_HOTJAR_ID=your-hotjar-id
VITE_SENTRY_DSN=your-sentry-dsn

# Feature Flags
VITE_ENABLE_USSD_PAYMENT=true
VITE_ENABLE_KASH_PAYMENT=true
VITE_ENABLE_GOOGLE_AUTH=true
VITE_MAINTENANCE_MODE=false
```

---

## Design Mantra

> **"If the Sahara sun hits it, it should glow gold."**  
> **"If Fenn isn't smiling, something is wrong."**  
> **"Mobile is the product. Desktop is the bonus."**

---

**Document:** FENNEC eSIM — Full Development Plan  
**Version:** 1.0  
**Date:** June 2026  
**Status:** 🟢 Ready for Development  
**Built for:** Tunisie Telecom × Claude Code  

---

*🦊 FENNEC — The Desert Knows No Borders.*
