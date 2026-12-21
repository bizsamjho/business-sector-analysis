# Design System: BizSamjho Platform

> **Source:** [`bizsamjho/business-sector-analysis`](https://github.com/bizsamjho/business-sector-analysis) (`frontend/src/styles/*`, `frontend/index.html`, `frontend/src/components/*`)  
> **Direction:** Editorial Research & Structured Financial Intelligence — Dark-First + Light Theme Support  
> **Influences:** Financial Times (editorial clarity), Stripe (calm precision), Morningstar (analytical structure)

---

## 1. Visual Theme & Atmosphere

BizSamjho is a calm, analytical business-research and industry-learning platform designed for high reading comfort and epistemic clarity.

- **Dark-first default** (`data-theme="dark"` in `index.html`, persisted in `localStorage` under `bizsamjho_theme_v1`): Deep charcoal-forest canvas (`#0b0e0c`) paired with layered dark sage-tinted surfaces (`#101412` → `#141916` → `#181e1b`) and vibrant emerald green primary accents (`#22b573`).
- **Warm editorial light theme** (`data-theme="light"`): Warm newsprint off-white canvas (`#f7f7f4`) with crisp white surfaces (`#ffffff`), deep forest green (`#133c2e`), rich charcoal text (`#141c18`), and burnished bronze accents (`#8c5a18`).
- **Accessibility:** WCAG 2.2 AA contrast verified across normal text (≥ 4.5:1; muted light text is ≥ 5.9:1 on `#f7f7f4`). Global `:focus-visible` ring uses `2px solid var(--brand-primary)` with `2px` offset. Full `@media (prefers-reduced-motion: reduce)` support.

---

## 2. Color Palette & Roles

### 2.1 Surface & Neutral Tokens

| Role | Token | Dark Theme (Default) | Light Theme |
| :--- | :--- | :--- | :--- |
| App canvas | `--bg-canvas` | `#0b0e0c` | `#f7f7f4` |
| Subtle surface / footer / sidebar base | `--bg-subtle` | `#101412` | `#eff0eb` |
| Card / panel / topbar surface | `--bg-surface` | `#141916` | `#ffffff` |
| Surface hover | `--bg-surface-hover` | `#1a211d` | `#fbfbf9` |
| Elevated surface (modals/drawers) | `--bg-elevated` | `#181e1b` | `#ffffff` |
| Tinted brand wash | `--bg-tinted` | `#12241c` | `#e8f1ec` |
| Soft amber wash | `--bg-amber-soft` | `#261f12` | `#faf3e4` |
| Soft slate wash | `--bg-slate-soft` | `#151e24` | `#edf1f4` |
| Soft rose wash | `--bg-rose-soft` | `#261617` | `#f9edeb` |
| Primary text | `--text-primary` | `#eef2ef` | `#141c18` |
| Secondary text | `--text-secondary` | `#c1cbc5` | `#37433d` |
| Muted / metadata text | `--text-muted` | `#8b9991` | `#55615b` |
| Text on brand primary | `--text-on-brand` | `#071710` | `#ffffff` |
| Subtle border | `--border-subtle` | `#212924` | `#dfdfd6` |
| Strong border | `--border-strong` | `#313d36` | `#c4c7bc` |
| Hairline divider | `--border-hairline` | `#1b221e` | `#e6e7df` |
| Editorial strong rule | `--brand-rule` | `#2c3630` | `#212925` |

> **Meta `theme-color`:** `#0c0f0e` (dark) / `#f7f7f4` (light).  
> **Translucent sticky headers:** `rgba(16, 20, 18, 0.92)` with `backdrop-filter: blur(8–10px)` in dark mode.

### 2.2 Brand & Accent Tokens

| Role | Token | Dark Theme | Light Theme |
| :--- | :--- | :--- | :--- |
| Primary action / active brand | `--brand-primary` | `#22b573` | `#133c2e` |
| Primary hover | `--brand-primary-hover` | `#2bc982` | `#0b291f` |
| Secondary accent / links | `--brand-secondary` | `#4fd193` | `#1d5742` |
| Burnished bronze accent | `--brand-accent` | `#d9a04a` | `#8c5a18` |
| Gold highlight | `--brand-gold` | `#e0ae57` | `#b88a35` |

### 2.3 Semantic Status Palette

| Status | BG (Dark / Light) | Text (Dark / Light) | Border (Dark / Light) |
| :--- | :--- | :--- | :--- |
| Positive | `#112a1e` / `#e5f2e9` | `#56d495` / `#145331` | `#1e4d37` / `#b8d8c2` |
| Warning | `#2a2110` / `#fbf3df` | `#e6b562` / `#764a0a` | `#4d3b1b` / `#e6d19a` |
| Danger | `#2d1616` / `#fbeceb` | `#f28b82` / `#94241f` | `#522424` / `#e7bdb9` |
| Neutral | `#1c221f` / `#eceee9` | `#b7c2bc` / `#3d4641` | `#2c3630` / `#cfd2ca` |

### 2.4 Epistemic Claim-Type Badge Palette

Distinctive signature of BizSamjho — visually communicates the evidentiary status of research claims.

| Claim Type | Class | BG (Dark / Light) | Text (Dark / Light) | Border (Dark / Light) |
| :--- | :--- | :--- | :--- | :--- |
| Fact | `.claim-fact` | `#112a1e` / `#e4efe6` | `#5fd69b` / `#16492e` | `#1f4f38` / `#b8d0be` |
| Interpretation | `.claim-interpretation` | `#15222d` / `#e8eef3` | `#8ec1ec` / `#22405a` | `#264056` / `#c0cfdd` |
| Assumption | `.claim-assumption` | `#2a2111` / `#faf0d9` | `#e9be6e` / `#6a450c` | `#4f3d1d` / `#e2cb98` |
| Unavailable / Calculated | `.claim-unavailable` | `#1b201d` / `#ebe9e2` | `#9faaa4` / `#454b47` | `#2c342f` / `#cdcbc1` |

### 2.5 Dark-Mode Sector Icon & Tier Pill Accents

| Element | Variant | BG | Text | Border |
| :--- | :--- | :--- | :--- | :--- |
| Sector icon | `accent-forest` | `#22b573` | `#071710` | `#22b573` |
| Sector icon | `accent-slate` | `#17232c` | `#8cc0e8` | `#273b4a` |
| Sector icon | `accent-bronze` | `#2b2112` | `#e6b462` | `#4b3a1e` |
| Sector icon | `accent-teal` | `#122825` | `#63d4c2` | `#204942` |
| Sector icon | `accent-sage` | `#1a2617` | `#9ed48a` | `#2f4628` |
| Sector icon | `accent-charcoal` | `#1d2320` | `#c3cec8` | `#303a34` |
| Tier pill | `tier-macro` | `#22b573` | `#071710` | `#22b573` |
| Tier pill | `tier-sector` | `#15222d` | `#8ec1ec` | `#264056` |
| Tier pill | `tier-sub` | `#2a2111` | `#e9be6e` | `#4f3d1d` |

---

## 3. Typography Rules

Loaded from Google Fonts in `frontend/index.html`:

- **Display & Headings (`--font-display`):** `'Plus Jakarta Sans'`, weights `500, 600, 700, 800`
- **Body / UI (`--font-sans`):** `'Inter'`, weights `400, 500, 600, 700` with `font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'`
- **Monospace / Codes & Figures (`--font-mono`):** `'IBM Plex Mono'`, weights `400, 500, 600` (always paired with `font-variant-numeric: tabular-nums` for numbers via `.tabular-nums` / `.mono-figure`)

### Fluid Type Scale

| Token | Value | Typical Usage |
| :--- | :--- | :--- |
| `--text-hero` | `clamp(2.2rem, 4vw, 3.15rem)` | Hero headlines |
| `--text-3xl` | `clamp(1.95rem, 3vw, 2.5rem)` | Page titles |
| `--text-2xl` | `clamp(1.5rem, 2.1vw, 1.9rem)` | Section headings |
| `--text-xl` | `clamp(1.2rem, 1.5vw, 1.4rem)` | Subsection titles |
| `--text-lg` | `1.125rem` (18px) | Lead paragraphs |
| `--text-card-title` | `1.0625rem` (17px) | Card headings |
| `--text-prose` | `1.03125rem` (16.5px) | Editorial reading copy |
| `--text-base` | `1rem` (16px) | Default body text |
| `--text-sm` | `0.875rem` (14px) | Buttons, nav links, compact UI |
| `--text-xs` | `0.75rem` (12px) | Eyebrows, badges, kbd hints, captions |

### Typographic Hierarchy
- **`h1, h2`:** `Plus Jakarta Sans`, weight `700`, `letter-spacing: -0.03em`, `line-height: 1.26`, `text-wrap: balance`.
- **`h3, h4`:** `Plus Jakarta Sans`, weight `600`, `letter-spacing: -0.018em`.
- **Body prose:** `line-height: 1.66` (`--leading-prose`), max reading measure `68ch` (`--measure-prose`).
- **Eyebrows (`.eyebrow`):** `IBM Plex Mono`, `0.75rem`, uppercase, `letter-spacing: 0.09em`, muted color, with a `6px` circular dot in `--brand-accent`.
- **Inline editorial emphasis (`.editorial-em`):** Italic, weight `400`, `--brand-secondary`.

---

## 4. Layout Shell & Grid Architecture

The application uses a **compact sticky topbar + collapsible left sidebar** shell (`.platform-frame`):

```
+-----------------------------------------------------------------------+
| Sticky Topbar (60px height)                                           |
| [☰] [⚡ bizsamjho.] | Understand Businesses    [Search Ctrl K] [☀|🌙] |
+-----------------+-----------------------------------------------------+
| Collapsible     | Main Content Column (.platform-content-col)         |
| Left Sidebar    |   <main id="main-content">                          |
| 248px expanded  |     Container max-width: 1240px                     |
| 68px collapsed  |     Inline padding: clamp(1.25rem, 4vw, 3.25rem)    |
|                 |   </main>                                           |
| Home            |                                                     |
| Learn (5 tracks)|   Footer (3-col grid: 1.8fr 1fr 1fr)                |
| Sectors         |     Strong top border: 1.5px solid var(--brand-rule)|
| Companies       |                                                     |
| Glossary        |                                                     |
| Methodology     |                                                     |
+-----------------+-----------------------------------------------------+
```

### Spacing Scale
`--space-1`: `0.25rem` (4px) · `--space-2`: `0.5rem` (8px) · `--space-3`: `0.75rem` (12px) · `--space-4`: `1rem` (16px) · `--space-5`: `1.25rem` (20px) · `--space-6`: `1.5rem` (24px) · `--space-8`: `2rem` (32px) · `--space-10`: `2.5rem` (40px) · `--space-12`: `3rem` (48px) · `--space-16`: `4rem` (64px) · `--space-20`: `5rem` (80px)

### Layout Tokens
- `--container-max`: `1240px`
- `--header-height`: `60px` (platform shell; base token `68px` overridden by `platform.css`)
- `--sidebar-width`: `248px`
- `--sidebar-collapsed-width`: `68px`

### Responsive Breakpoints
- `1180px`: Hide topbar tagline divider (`.topbar-tagline`).
- `960px`: Collapse sidebar into mobile drawer behavior.
- `860px`: Hide desktop nav links, search label, and `Ctrl K` hint; show mobile menu button; stack footer grid to 1 column.
- `820px` / `640px`: Explorer and table responsiveness.
- `520px`: Icon-only theme switcher (hide `.theme-switch-label`).

---

## 5. Geometry, Elevation & Motion

### Border Radii
- `--radius-sm`: `6px` — Buttons, search triggers, inputs, brand icon, keyboard hints (`3px` inner), skeleton lines
- `--radius-md`: `10px` — Topbar search, expandable accordion cards, term popovers, state cards, theme switcher
- `--radius-lg`: `14px` — Search modal dialog, larger panel cards
- `--radius-pill`: `999px` — Claim badges, audience depth toggle, tier pills, filter chips

### Elevation & Shadows
Restrained, subtle elevation — depth relies primarily on surface luminance shifts and crisp `1px` borders rather than heavy shadows.

| Token | Dark Theme | Light Theme |
| :--- | :--- | :--- |
| `--shadow-xs` | `0 1px 2px rgba(0, 0, 0, 0.3)` | `0 1px 2px rgba(19, 60, 46, 0.04)` |
| `--shadow-sm` | `0 8px 24px rgba(0, 0, 0, 0.32)` | `0 6px 20px rgba(19, 60, 46, 0.06)` |
| `--shadow-md` | `0 18px 46px rgba(0, 0, 0, 0.45)` | `0 18px 44px rgba(19, 60, 46, 0.1)` |

### Motion & Transitions
Calm, purposeful, zero bounce:
- `--ease-out`: `cubic-bezier(0.22, 1, 0.36, 1)`
- `--transition-fast`: `150ms var(--ease-out)` — Hover, focus, button, and color transitions
- `--transition-med`: `240ms var(--ease-out)` — Sidebar collapse grid transition
- Loading pulse (`@keyframes calmPulse`): `1.6s ease-in-out infinite`, opacity `0.55` ↔ `0.9`

---

## 6. Core Component Patterns

- **Iconography:** `lucide-react` (`^0.511.0`) — clean uniform stroke icons (`14px` theme/chevron, `15–16px` search/brand, `18–19px` sidebar/menu).
- **Buttons:**
  - `.btn-primary`: Solid `--brand-primary` fill, `#071710` (dark) / `#ffffff` (light) text, `6px` radius, `0.68rem 1.25rem` padding, weight `500–600`.
  - `.btn-secondary`: `--bg-surface` fill, `1px solid var(--border-strong)`, hover highlights border with `--brand-primary`.
  - `.btn-ghost`: Transparent fill, `--brand-primary` text, `--bg-tinted` hover wash.
- **Brand Mark:** `28×28px` rounded square (`6px` radius) in `--brand-primary` with `Zap` icon + lowercase `bizsamjho` wordmark + `--brand-accent` period dot.
- **Global Search Trigger & Overlay (`Ctrl K` / `Cmd K`):** Rounded input-like button with `.kbd-hint` chip opening a centered `640px` modal dialog (`max-height: 78vh`, blurred backdrop `rgba(20, 32, 27, 0.46)`) with grouped uppercase monospace results.
- **Theme Switcher:** Two-option segmented control (`Light` / `Dark`) inside a `--bg-canvas` pill-like bordered container; active button uses `--bg-tinted` and `--brand-secondary`.
- **Audience Depth Toggle:** Pill segmented control in `--bg-subtle` (`Beginner` / `Analyst` depth modes) with elevated active pill.
- **Claim Badge:** Compact monospace pill (`0.18rem 0.55rem`) color-coded to Fact, Interpretation, Assumption, or Unavailable/Calculated.
- **Inline Term Tooltip:** Dashed `--brand-accent` underline (`1.5px`) on interactive terms; opens a `min(330px, 85vw)` floating popover showing plain explanation, technical detail, and glossary link.
- **Expandable Accordion Card:** `--bg-surface` card with `1px solid var(--border-subtle)`, rotates chevron `180°` on open, strengthens border to `--border-strong`.
- **Analytical Visuals & Diagrams:** Interactive SVG ecosystem maps, manufacturing process flows, value chain diagrams, cutaway diagrams, entry-barrier heatmaps, cost-structure visuals, and tabular-num comparison tables (`.se-compare-table` with alternating subtle rows).
- **State Cards:** Rounded `10px` panels for loading skeletons, empty states, and rose-tinted error alerts.

---

## 7. Do's & Don'ts for Stitch / UI Generation

### Do
- Default to the **dark charcoal-forest palette** (`#0b0e0c` canvas, `#141916` surface, `#22b573` emerald accent) with full parity in warm newsprint light mode (`#f7f7f4` canvas, `#ffffff` surface, `#133c2e` forest green).
- Use **`Plus Jakarta Sans`** for headings, **`Inter`** for body/UI, and **`IBM Plex Mono` (`tabular-nums`)** for every metric, table figure, eyebrow label, badge, and shortcut chip.
- Separate content sections using **subtle borders, surface tint steps, and generous spacing** rather than heavy drop shadows.
- Distinguish factual data, interpretations, and assumptions visually with the **epistemic claim badge palette**.
- Keep editorial reading columns constrained to `68ch` for readability.

### Don't
- Do not use pure black (`#000000`) or harsh neon greens; stay grounded in the forest-charcoal neutral ramp.
- Do not mix bouncy/elastic animations; keep transitions crisp (`150–240ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
- Do not omit borders on cards in dark mode — `--border-subtle: #212924` is essential for structural hierarchy.
- Do not use proportional numerals for financial figures, ratios, or comparison tables.
