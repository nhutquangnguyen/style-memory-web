# StyleMem Web Revamp Plan

## Design Vision: Minimalist Beauty Platform

**Inspiration**: Aesop, Glossier, Apple - Clean, sophisticated, confidence-inspiring

**Core Principles**:
1. **Less is more** - Remove visual noise, let content breathe
2. **Professional elegance** - Sophisticated without being cold
3. **Beauty-focused** - Warm neutrals with subtle rose accents
4. **Unified experience** - Consistent across all pages

---

## New Design System

### Color Palette

```
Primary:
- Stone 900 (#1c1917)     - Primary text, buttons
- Stone 700 (#44403c)     - Secondary text
- Stone 500 (#78716c)     - Muted text
- Stone 100 (#f5f5f4)     - Backgrounds

Accent (Beauty Rose):
- Rose 500 (#f43f5e)      - Primary accent (sparingly)
- Rose 100 (#ffe4e6)      - Subtle highlights
- Rose 50 (#fff1f2)       - Hover states

Neutral:
- White (#ffffff)         - Cards, surfaces
- Stone 50 (#fafaf9)      - Page backgrounds
```

### Typography

```
Font: Inter (already installed)

Hierarchy:
- Hero: 4xl-6xl, font-light, tracking-tight
- H1: 3xl-4xl, font-medium
- H2: 2xl, font-medium
- H3: xl, font-medium
- Body: base, font-normal
- Small: sm, text-stone-500
```

### Components Style

```
Buttons:
- Primary: bg-stone-900 text-white rounded-full px-6 py-3
- Secondary: border border-stone-200 rounded-full px-6 py-3
- Ghost: text-stone-600 hover:text-stone-900

Cards:
- bg-white rounded-2xl border border-stone-100 shadow-sm
- Hover: shadow-md transition-shadow

Inputs:
- bg-white border border-stone-200 rounded-xl px-4 py-3
- Focus: border-stone-400 ring-0
```

### Spacing

```
Section padding: py-24 lg:py-32
Container: max-w-6xl mx-auto px-6
Card gap: gap-6 or gap-8
```

---

## Page-by-Page Revamp

### 1. HOME PAGE (`/`)

**Current Issues**:
- Mixed design languages (gray minimal + pink/purple gradients)
- Too many placeholder emojis
- Hardcoded data
- Cluttered DigitalPortfolios section

**New Structure**:

```
┌─────────────────────────────────────────┐
│ Navigation (sticky, minimal)            │
├─────────────────────────────────────────┤
│                                         │
│ HERO                                    │
│ "Discover Your Next Look"               │
│ [Search bar - clean, single line]       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ FEATURED SALONS                         │
│ Grid of 4-8 salon cards                 │
│ (real data from Supabase)               │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ HOW IT WORKS (optional)                 │
│ 3 simple steps                          │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ CTA FOR BUSINESS                        │
│ "Own a salon? Join StyleMem"            │
│                                         │
├─────────────────────────────────────────┤
│ Footer                                  │
└─────────────────────────────────────────┘
```

**Key Changes**:
- Remove DigitalPortfolios section (move to dedicated /explore page later)
- Simplify search to single clean bar
- Remove emoji icons from buttons
- Use real salon images
- Muted rose accent only on hover/active states

---

### 2. BUSINESS PAGE (`/business`)

**Current Issues**:
- Excessive emojis (30+ per section)
- Heavy gradients everywhere
- Phone mockup with placeholder content
- Before/After comparison is overwhelming

**New Structure**:

```
┌─────────────────────────────────────────┐
│ Navigation                              │
├─────────────────────────────────────────┤
│                                         │
│ HERO                                    │
│ "Your Portfolio, Elevated"              │
│ Subtitle in Vietnamese                  │
│ [Email input] [CTA button]              │
│                                         │
│ [Clean app screenshot - right side]     │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ FEATURES (4 cards, icon + text)         │
│ - Professional Photos                   │
│ - Client History                        │
│ - Cloud Backup                          │
│ - Quick Search                          │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ SOCIAL PROOF                            │
│ 2-3 testimonials, clean cards           │
│ No emoji ratings, use subtle stars      │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ PRICING                                 │
│ 2 plans: Free Beta + Early Adopter      │
│ Remove "Pro" coming soon                │
│ Clean table/cards                       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ FAQ (collapsible)                       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ FINAL CTA                               │
│ Simple, clean signup form               │
│                                         │
├─────────────────────────────────────────┤
│ Footer                                  │
└─────────────────────────────────────────┘
```

**Key Changes**:
- Remove 90% of emojis
- Replace gradients with solid colors + subtle shadows
- Clean phone mockup or remove entirely
- Remove "VS" before/after comparison
- Streamline to 2 pricing tiers
- Vietnamese copy stays, but cleaner formatting

---

### 3. STORE PAGE (`/store/[slug]`)

**Current Issues**:
- Fake follower counts (15.2k)
- Non-functional Follow button
- Debug console.logs
- Fake engagement numbers

**New Structure**:

```
┌─────────────────────────────────────────┐
│ Back to Home | Store Name               │
├─────────────────────────────────────────┤
│                                         │
│ STORE HEADER                            │
│ [Avatar] Store Name                     │
│          Location | Phone               │
│          XX works                       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ SERVICE FILTERS (horizontal scroll)     │
│ [All] [Haircut] [Color] [Styling]       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ GALLERY GRID                            │
│ 3-column masonry-style                  │
│ Clean hover effect                      │
│                                         │
├─────────────────────────────────────────┤
│ Footer (minimal or none)                │
└─────────────────────────────────────────┘
```

**Key Changes**:
- Remove fake metrics (followers, likes)
- Remove non-functional Follow button
- Remove console.log statements
- Cleaner service filter pills (no emoji icons)
- Simpler hover effect on photos
- Add "Back" navigation

---

## Component Changes Summary

| Component | Changes |
|-----------|---------|
| `Navigation.tsx` | Stone colors, remove gradients, clean text links |
| `ModernFooter.tsx` | Remove emojis, fix dead links, update copyright |
| `globals.css` | New design tokens, remove Instagram animations |
| `MerchantExploration.tsx` | Full redesign - minimal hero + clean cards |
| `DigitalPortfolios.tsx` | DELETE or move to /explore |
| `Hero.tsx` | Remove 90% emojis, solid colors, clean form |
| `Features.tsx` | Simple icon cards, no gradients |
| `Testimonials.tsx` | 2-3 clean quotes, no emoji ratings |
| `Pricing.tsx` | 2 tiers only, minimal design |
| `CTA.tsx` | Simple form, remove floating elements |
| `StorePageClient.tsx` | Remove fake data, clean header |

---

## Files to Modify

### Phase 1: Foundation
1. `src/app/globals.css`
2. `src/components/Navigation.tsx`
3. `src/components/ModernFooter.tsx`

### Phase 2: Home Page
4. `src/app/page.tsx`
5. `src/components/MerchantExploration.tsx`
6. DELETE `src/components/DigitalPortfolios.tsx`

### Phase 3: Business Page
7. `src/components/Hero.tsx`
8. `src/components/Features.tsx`
9. `src/components/Testimonials.tsx`
10. `src/components/Pricing.tsx`
11. `src/components/CTA.tsx`

### Phase 4: Store Page
12. `src/app/store/[slug]/StorePageClient.tsx`
13. `src/components/VisitModal.tsx`

---

## Before & After Visual Comparison

### Colors
```
BEFORE                          AFTER
─────────────────────────────────────────
Pink 500 (#ec4899)      →      Rose 500 (accent only)
Purple 600 (#9333ea)    →      REMOVE
Indigo 950 (#1e1b4b)    →      Stone 900
Gray 900 (#111827)      →      Stone 900
Multiple gradients      →      Solid colors
```

### Typography
```
BEFORE                          AFTER
─────────────────────────────────────────
font-black (900)        →      font-medium (500)
Gradient text           →      Solid stone-900
UPPERCASE headings      →      Sentence case
Emojis in headings      →      No emojis
```

### UI Elements
```
BEFORE                          AFTER
─────────────────────────────────────────
Rounded-2xl gradients   →      Rounded-2xl white + border
Floating animated badges →     Static, subtle badges
Heavy shadows           →      shadow-sm to shadow-md
Pink/purple focus rings →      Stone focus rings
```

---

## Questions Before Implementation

1. **Keep Vietnamese copy on business page?** (Recommend: Yes)
2. **Keep English on consumer pages?** (Recommend: Yes)
3. **App screenshots available for hero?** (Need real screenshots)
4. **Social media links for footer?** (Need real URLs)
5. **Remove pricing or keep 2 tiers?** (Recommend: Keep 2)

---

## Success Criteria

After revamp:
- [ ] Consistent color palette across all pages
- [ ] No jarring visual transitions between sections
- [ ] Zero emojis in headings/buttons (max 1-2 decorative per page)
- [ ] Zero placeholder images
- [ ] Zero non-functional buttons
- [ ] Zero console.log in production
- [ ] Professional enough for B2B
- [ ] Approachable for consumers
- [ ] Loads fast, feels premium
