# Bipolar Factory Website

## Project Overview

Complete redesign of the Bipolar Factory company website, built from scratch with Next.js 16 App Router, TypeScript, Tailwind CSS v4, and Framer Motion. The site showcases the company's products (OLY Store Sync, OLY Control Center, Metawood), technology partnership services, case studies, and company information. Dark-themed throughout with an orange brand accent.

## Tech Stack

- **Framework**: Next.js 16 (App Router, `src/app/` directory)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (design tokens configured via `@theme` block in `globals.css`, no `tailwind.config.ts`)
- **Animations**: Framer Motion 12 (scroll-triggered via `whileInView`)
- **Icons**: Lucide React
- **Theme**: next-themes (dark mode default, system detection disabled)
- **Forms**: react-hook-form 7 + zod 4 + @hookform/resolvers
- **Fonts**: Syne (display/headings) + DM Sans (body) — loaded via `next/font/google` in `layout.tsx`
- **Carousel**: embla-carousel-react (for testimonials or product sliders)
- **Utilities**: clsx + tailwind-merge (combined in `cn()` helper at `src/lib/utils.ts`)

## Design System

### Colors (defined in `src/app/globals.css` under `@theme`)

| Token                    | Value                          | Usage                       |
|--------------------------|--------------------------------|-----------------------------|
| `brand-orange`           | `#FF6B00`                      | Primary accent, CTAs        |
| `brand-orange-light`     | `#FF8533`                      | Hover states                |
| `brand-orange-dark`      | `#CC5500`                      | Active/pressed states       |
| `brand-orange-glow`      | `rgba(255, 107, 0, 0.15)`     | Glow effects                |
| `surface-dark`           | `#08080A`                      | Page background             |
| `surface-card`           | `#111113`                      | Card backgrounds            |
| `surface-elevated`       | `#18181B`                      | Input fields, elevated UI   |
| `surface-footer`         | `#060608`                      | Footer background           |
| `border-subtle`          | `rgba(255, 255, 255, 0.07)`   | Borders, dividers           |
| `border-hover`           | `rgba(255, 107, 0, 0.3)`      | Hover border accent         |
| `text-primary`           | `#F5F5F0`                      | Headings, body text         |
| `text-secondary`         | `#8A8A8A`                      | Descriptions, subtitles     |
| `text-muted`             | `#555555`                      | Labels, metadata            |

### Fonts

- **`font-display`** (`--font-display`): Syne — used for all headings (`h1`-`h6`), big numbers, brand text
- **`font-body`** (`--font-body`): DM Sans — used for body copy, labels, buttons, navigation

### Custom Animations (CSS)

Defined in `@theme` keyframes: `fade-up`, `fade-in`, `glow-pulse`, `marquee`, `marquee-reverse`, `float`, `scroll-line`.

### Utility Classes

- `.gradient-text` — orange gradient text fill
- `.glow-orange` — orange box-shadow glow
- `.marquee-track` — infinite horizontal scroll
- `.dot-grid` — subtle dot pattern background

## Component Library

### UI Components (`src/components/ui/`)

| Component         | File                  | Description                                                  |
|--------------------|-----------------------|--------------------------------------------------------------|
| `Button`           | `Button.tsx`          | Polymorphic button/link. Variants: `primary`, `secondary`, `ghost`. Sizes: `sm`, `md`, `lg`. Accepts `href` (renders as `Link`), `external`, `icon`, `type`, `disabled`. |
| `SectionHeading`   | `SectionHeading.tsx`  | Reusable section header with optional `eyebrow`, `title` (supports HTML via `dangerouslySetInnerHTML`), `subtitle`. Alignment: `left`, `center`, `right`. Wrapped in `FadeIn`. |
| `Accordion`        | `Accordion.tsx`       | Expandable FAQ-style accordion with Framer Motion transitions. |
| `VideoPlayer`      | `VideoPlayer.tsx`     | Video component with play/pause overlay.                     |

### Animation Components (`src/components/animations/`)

| Component            | File                     | Description                                                |
|-----------------------|--------------------------|------------------------------------------------------------|
| `FadeIn`              | `FadeIn.tsx`             | Scroll-triggered fade with directional slide (`up`, `down`, `left`, `right`). Props: `direction`, `delay`, `duration`. |
| `CountUp`             | `CountUp.tsx`            | Animated number counter triggered on viewport entry.       |
| `StaggerContainer`    | `StaggerContainer.tsx`   | Parent container for staggered child animations. Use with `staggerItemVariants` export. |

### Layout Components (`src/components/layout/`)

| Component  | File          | Description                                            |
|------------|---------------|--------------------------------------------------------|
| `Navbar`   | `Navbar.tsx`  | Fixed top navbar with logo, nav links, mobile menu, CTA button. |
| `Footer`   | `Footer.tsx`  | Full site footer with navigation, services, socials, address, copyright. |

### Section Components (`src/components/sections/`)

Empty placeholder directories for page-specific section extraction:
`home/`, `about/`, `products/`, `partnership/`, `casestudies/`, `contact/`.

## Project Structure

```
src/
  app/
    globals.css          # Tailwind v4 theme config + global styles
    layout.tsx           # Root layout (fonts, ThemeProvider, Navbar, Footer)
    page.tsx             # Homepage (7 sections, all inline)
    not-found.tsx        # Custom 404 page
    favicon.ico
    about/
      page.tsx           # About page
    products/
      page.tsx           # Products showcase
    technology-partnership/
      page.tsx           # Partnership services
    case-studies/
      page.tsx           # Case studies listing
      bihar-election/
        page.tsx         # Bihar election case study detail
    contact/
      page.tsx           # Contact form + info (react-hook-form + zod)
  components/
    animations/          # FadeIn, CountUp, StaggerContainer
    layout/              # Navbar, Footer
    sections/            # Page-specific section components (empty dirs)
    ui/                  # Button, SectionHeading, Accordion, VideoPlayer
  hooks/                 # Custom React hooks
  lib/
    constants.ts         # All site data: PRODUCTS, SERVICES, COMPANY_INFO, etc.
    utils.ts             # cn() helper (clsx + tailwind-merge)
  types/
    index.ts             # TypeScript interfaces: Product, Service, CaseStudy, CompanyInfo, etc.
public/
  images/                # Product images, client logos, case study images
  videos/                # Product demo videos
```

## Pages

| Route                          | File                                        | Description                                                      |
|-------------------------------|---------------------------------------------|------------------------------------------------------------------|
| `/`                            | `src/app/page.tsx`                          | Homepage: Hero, Products Preview, Partnership, Case Study Highlight, Testimonials, Client Marquee, CTA Banner |
| `/products`                    | `src/app/products/page.tsx`                 | Full product showcase with video players and feature lists        |
| `/technology-partnership`      | `src/app/technology-partnership/page.tsx`    | Partnership model, services grid, tech stack, pillars            |
| `/about`                       | `src/app/about/page.tsx`                    | Company story, mission, values, team, industries served          |
| `/case-studies`                | `src/app/case-studies/page.tsx`             | Case studies listing page                                        |
| `/case-studies/bihar-election` | `src/app/case-studies/bihar-election/page.tsx` | Bihar election case study detail with metrics and solution pillars |
| `/contact`                     | `src/app/contact/page.tsx`                  | Contact form (validated) + company info cards + social links     |
| 404                            | `src/app/not-found.tsx`                     | Custom branded 404 page                                          |

## Data & Constants

All site content lives in `src/lib/constants.ts`. Key exports:

- `NAV_LINKS` — Navigation links (includes external Careers link)
- `PRODUCTS` — 3 products (OLY Store Sync, OLY Control Center, Metawood)
- `SERVICES` — 7 technology partnership services
- `PARTNERSHIP_PILLARS` — 6 partnership value propositions
- `TESTIMONIALS` — 3 client testimonials
- `FAQ_ITEMS` — 5 frequently asked questions
- `BIHAR_CASE_STUDY` — Featured case study with metrics
- `COMPANY_INFO` — Company name, legal name, address, phone, email, social links, office hours
- `VALUES` — 6 company values
- `MISSION_STATEMENT` / `ABOUT_TEXT` — Long-form company text
- `INDUSTRIES` — 6 served industries
- `TECH_STACK` — Technology categories with specific tools

## Adding New Content

### Adding a New Product

1. Add a `Product` entry to the `PRODUCTS` array in `src/lib/constants.ts`
2. Place product images in `public/images/products/` (need both `imageSrc` and `cardImageSrc`)
3. Place product demo video in `public/videos/`
4. The products page and homepage preview will pick it up automatically

### Adding a New Case Study

1. Define a `CaseStudy` object in `src/lib/constants.ts` (follow the `BIHAR_CASE_STUDY` pattern)
2. Create a new route directory: `src/app/case-studies/[slug]/page.tsx`
3. Add case study images to `public/images/case-studies/`
4. Include `metrics`, `solutionPillars`, and `tags` for the detail page

### Adding a New Service

1. Add a `Service` entry to the `SERVICES` array in `src/lib/constants.ts`
2. Choose an icon name from Lucide React (string form, e.g. `"Brain"`)
3. The technology partnership page will render it automatically

### Adding a New Testimonial

1. Add a `Testimonial` entry to the `TESTIMONIALS` array in `src/lib/constants.ts`
2. Place the author's image in `public/images/clients/`

### Adding a New Page

1. Create a directory under `src/app/` matching the desired route
2. Add a `page.tsx` file (use `"use client"` if the page uses hooks or Framer Motion)
3. Use the established design system: `SectionHeading` for headers, `FadeIn`/`StaggerContainer` for animations, `Button` for CTAs
4. Add top padding `pt-24` or `pt-32` to account for the fixed navbar
5. Metadata: export a `metadata` object from server component pages, or rely on the root layout template (`%s | Bipolar Factory`)

## Conventions

- All page components using React hooks or Framer Motion must start with `"use client"`
- Use `next/link` for internal navigation, `next/image` for images
- Apply `font-display` class for headings, `font-body` for body text
- Use the `cn()` utility from `@/lib/utils` for conditional class merging
- Consistent spacing: sections use `py-24`, content containers use `max-w-7xl mx-auto px-6`
- Cards follow the pattern: `bg-surface-card border border-border-subtle rounded-2xl`
- Hover effects: `hover:border-brand-orange/30` for cards, `hover:text-brand-orange` for links

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

## Build & Deploy

```bash
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```
