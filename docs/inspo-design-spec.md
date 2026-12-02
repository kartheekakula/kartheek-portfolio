# Reference Design Specification (`pranjalthange.xyz`)

> **Inspected URL:** `https://www.pranjalthange.xyz/`  
> **Viewports Measured:** Desktop `1440×900` (`scrollHeight: 12989px`), Mobile `390×844` (`scrollHeight: 11241px`)  
> **Screenshots Directory:** [`docs/inspo-screenshots/`](./inspo-screenshots/)

---

## 1. Design Tokens

### 1.1 Colors

#### `:root` CSS Variables (Dark Base Defaults)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#000000` (`#000`) | Global `html` fallback background & dark sections (`Projects`, `Experience`) |
| `--fg` | `#F9F9F9` | Light foreground text on dark sections |
| `--accent` | `#E85002` | Primary tangerine-orange highlight (`"Let's make it real."` marker, Projects aurora) |
| `--muted` | `#646464` | Low-emphasis labels on dark backgrounds (`01`, `02`, `03`, coming-soon label) |
| `--surface` | `#111111` (`#111`) | Dark surface token |
| `--border` | `#1A1A1A` | Subtle dark dividers (1px vertical pipe separator in Project eyebrow) |

#### Section & UI Surface Palette (Exact Computed HEX)
| Role | Light Sections (`Hero`, `About`, `Skills`, `Contact`) | Dark Sections (`Projects`, `Experience`) |
| :--- | :--- | :--- |
| **Page / Section Background** | `#EFEBE3` (warm bone/cream) | `#000000` (pure black) |
| **Primary Text (Ink)** | `#0A0A0A` (and `#1E1811` on Contact email) | `#F9F9F9` (and `#FFFFFF` on active progress / marquee) |
| **Secondary / Body Text** | `#2C2C28` (About bio paragraphs) / `#57534A` (Skills desc, Experience org) | `#A0A0A0` (Project description) |
| **Muted Labels** | `#6B665C` (`Category 01`, Experience year) / `#6B6B63` (`ma-foot-tag`) | `#646464` (`01`, `02`, `03`) / `rgba(255, 255, 255, 0.45)` (`SCROLL`, `01 / 03`) |
| **Card Surface** | `#FFFFFF` (`xp-card` on black Experience backdrop) | Transparent over `#000000` + aurora gradient |
| **Borders & Hairlines** | `rgba(10, 10, 10, 0.25)`–`0.30` (CTA underline resting)<br>`rgba(10, 10, 10, 0.35)` (`xp-tag` pill border)<br>`rgba(10, 10, 10, 0.90)` (`xp-card-top` divider)<br>`#0A0A0A` 1.5px (`footer-social-icon`)<br>`#C9C5BD` (Skills SVG base arc), `#151310` (active arc) | `rgba(255, 255, 255, 0.20)` (`proj-cta` border)<br>`rgba(255, 255, 255, 0.22)` (`proj-progress-track`)<br>`rgba(255, 255, 255, 0.08)` (mobile project card top border)<br>`rgba(255, 255, 255, 0.13)` (project tech chip border) |
| **Chips / Tags / Pills** | **Hero pills (`.mh-pill-btn`)**: bg `#0A0A0A`, text `#EFEBE3`<br>**Skills pills (`.sk-tag`)**: bg `#151310`, text `#F5F1E8`, border `1px solid #151310`<br>**Experience tags (`.xp-tag`)**: bg `transparent`, text `#0A0A0A`, border `1px solid rgba(10, 10, 10, 0.35)`<br>**Skills Index Circles**: active bg `#151310`, text `#F5F1E8`; inactive bg `#EFEBE3`, text `rgba(10, 10, 10, 0.75)`, border `2px solid rgba(10, 10, 10, 0.40)` | **Project Tech Tags**: bg `rgba(255, 255, 255, 0.07)`, text `#D0D0D0`, border `1px solid rgba(255, 255, 255, 0.13)` |
| **Buttons & Hover States** | **Nav links**: `opacity: 0.75` → hover `1.0`<br>**Hero pills**: bg `#0A0A0A` → hover `opacity: 0.82`<br>**Footer social icons**: bg `transparent`, text `#0A0A0A` → hover bg `#0A0A0A`, text `#EFEBE3`<br>**Footer email**: `#1E1811` → hover `text-shadow: 0 6px 18px rgba(30, 24, 17, 0.3)` | **Project CTA (`VIEW LIVE ↗`)**: bg `transparent`, text `#F9F9F9`, border `rgba(255,255,255,0.2)` → hover bg `#F9F9F9`, text `#000000`, border `#F9F9F9` |
| **Accents & Gradients** | `#E85002` highlight box behind Contact line 2; `"Say hii"` bubble bg `#0A0A0A`, text `#FFFFFF` | **Aurora Gradient**: `repeating-linear-gradient(100deg, #E85002 10%, #C10801 17%, #4E8D8A 24%, #FF8200 31%, #7A1A00 38%)` with `blur(12px)` and `opacity: 0.85` |

---

### 1.2 Typography

#### Font Loading (`<link>` + `next/font` + `@font-face`)
- **`next/font/google` CSS variables on `<html>`**:
  - `--font-display`: `"Playfair Display", serif` (`400`, `700`, `900`, normal & italic — `700 normal` & `700 italic` actively loaded)
  - `--font-body`: `"Space Grotesk", sans-serif` (`300`, `400`, `500`, `700` — `300`, `500`, `700` actively loaded)
- **Self-hosted `@font-face` rules (local `/fonts/...`)**:
  - `--font-hero-sans`: `"Neue Montreal", "Helvetica Neue", Helvetica, Arial, sans-serif` (`/fonts/NeueMontreal-Medium.woff2`, weight `500` declared; rendered with bold/extrabold weights `700`–`800` via browser synthesis or weight fallback).
  - Declared in `:root` (unloaded/unused on main DOM): `"The Seasons"`, `"Tempting"`, `"Game Over"`, `"Coolvetica"`, `"KG Primary Italics"`, `"Champagne Limousines"`, `"TS Block"`.
- **No monospace fonts** are loaded or used anywhere in the UI.

#### Type Scale (Desktop `1440px` vs Mobile `390px`)
| Element | Font Family | Weight | Desktop Size / Line-Height | Mobile Size / Line-Height | Letter Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Name (`h1.mh-headline`)** | Neue Montreal | `800` | `clamp(58px, 12vw, 196px)` → `172.8px` / `158.98px` (`0.92`) | `clamp(36px, 12vw, 64px)` → `46.8px` / `43.06px` (`0.92`) | `0` (`normal`) | `uppercase` |
| **Top-Left Tag (`.mh-foot-tag`)** | Space Grotesk | `800` | `12px` / `18px` | `12px` / `18px` | `0.04em` (`0.48px`) | `uppercase` |
| **Nav Links (`.mh-nav-link`)** | Space Grotesk | `500` | `13px` / `19.5px` | `13px` / `19.5px` | `0.06em` (`0.78px`) | `uppercase` |
| **Hero Copyright (`©2026`)** | Space Grotesk | `500` | `14px` / `21px` | `14px` / `21px` | `normal` | `none` |
| **Hero Pills (`.mh-pill-btn`)** | Space Grotesk | `600` | `13px` / `19.5px` | `11px` / `16.5px` | `0.02em` (`0.26px`) | `none` |
| **About Heading (`h2.ma-hey`)** | Neue Montreal | `800` | `clamp(40px, 5vw, 72px)` → `72px` / `72px` (`1.0`) | `40px` / `40px` (`1.0`) | `normal` | `none` |
| **About Short Bio (`.ma-bio-short`)** | Space Grotesk | `800` | `14.4px` / `23.04px` (`1.6`) | `14px` / `22.4px` (`1.6`) | `-0.01em` (`-0.144px`) | `none` |
| **About Long Bio (`.ma-bio-long`)** | Space Grotesk | `600` | `19px` / `31.35px` (`1.65`) | `19px` / `31.35px` (`1.65`) | `-0.03em` (`-0.57px`) | `none` |
| **Projects Heading (`.proj-heading`)** | Neue Montreal | `500` | `93.6px` / `88.92px` (`0.95`) | `48px` / `45.6px` (`0.95`) | `-2.81px` (`-0.03em`) | `none` |
| **Project Card Title (`h3`)** | Neue Montreal | `500` | `57.6px` / `54.72px` (`0.95`) | `36px` / `34.2px` (`0.95`) | `-1.73px` (`-0.03em`) | `none` |
| **Project Description (`p`)** | Neue Montreal | `500` | `14.4px` / `24.48px` (`1.7`) | `13px` / `22.1px` (`1.7`) | `normal` | `none` |
| **Project Label (`01`, `DEVELOPER...`)** | Space Grotesk | `500` | `11px` / `16.5px` | `11px` / `16.5px` | `2.75px` (`0.25em`) | `uppercase` |
| **Projects `"SCROLL"`** | Space Grotesk | `500` | `15px` / `22.5px` | Hidden on mobile | `4.8px` (`0.32em`) | `uppercase` |
| **Projects `"01 / 03"`** | Space Grotesk | `500` | `12px` / `18px` | Hidden on mobile | `2.64px` (`0.22em`) | `none` |
| **Projects CTA (`VIEW LIVE ↗`)** | Space Grotesk | `500` | `13px` / `19.5px` | `13px` / `19.5px` | `2.34px` (`0.18em`) | `uppercase` |
| **Project Tech Chip** | Neue Montreal | `500` | `10px` / `15px` | `10px` | `1.2px` (`0.12em`) | `uppercase` |
| **Skills `"CATEGORY 01"`** | Space Grotesk | `700` | `11px` / `16.5px` | `11px` / `16.5px` | `2.42px` (`0.22em`) | `uppercase` |
| **Skills Category Title (`h3`)** | Playfair Display | `700` | `51.84px` / `55.99px` (`1.08`) | `32px` / `34.56px` (`1.08`) | `normal` | `none` |
| **Skills Description (`p`)** | Space Grotesk | `300` | `13.68px` / `21.89px` (`1.6`) | `13px` / `20.8px` (`1.6`) | `normal` | `none` |
| **Skills Pill Chip (`.sk-tag`)** | Space Grotesk | `700` | `15.12px` / `22.68px` | `15px` / `22.5px` | `0.15px` (`0.01em`) | `none` |
| **Skills Arc Circle Numeral** | Playfair Display | `700` | Active `19px`, Inactive `14px` | Hidden (`sk-curve` hidden `<900px`) | `normal` | `none` |
| **Experience Marquee (`.xp-mark-run`)** | Neue Montreal | `800` | `clamp(90px, 15vw, 220px)` → `216px` / `216px` | `clamp(64px, 30vw, 140px)` → `117px` / `117px` | `-0.02em` | `none` |
| **Experience Role (`.xp-role`)** | Neue Montreal | `700` | `clamp(24px, 3vw, 42px)` → `42px` / `44.1px` | `24px` / `25.2px` | `-0.01em` | `none` |
| **Experience Year (`.xp-year`)** | Space Grotesk | `700` | `clamp(13px, 1.1vw, 16px)` → `15.84px` / `23.76px` | `13px` | `0.14em` | `none` |
| **Experience Org (`.xp-org`)** | Space Grotesk | `400` | `clamp(14px, 1.1vw, 17px)` → `~15.8px` / `1.6` | `14px` | `normal` | `none` |
| **Experience Pill (`.xp-tag`)** | Space Grotesk | `600` | `13.68px` / `20.52px` | `12px` / `18px` | `0.06em` | `uppercase` |
| **Contact Heading (`.footer-heading`)** | Neue Montreal | `700` | `clamp(30px, 4vw, 48px)` → `48px` / `52.8px` | `30px` / `33px` | `-0.01em` | `none` |
| **Contact Email (`.footer-email`)** | Neue Montreal | `800` | `clamp(28px, 4.4vw, 56px)` → `56px` / `58.8px` | `28px` | `-0.01em` | `none` |
| **Contact CTA (`Contact Now ↗`)** | Space Grotesk | `700` | `18px` / `27px` | `15px` | `normal` | `none` |
| **`"Say hii"` Bubble** | Space Grotesk | `600` | `13px` | `13px` | `0.02em` | `none` |

---

### 1.3 Layout & Spacing

| Metric | Desktop (`1440px`) | Mobile (`390px`) |
| :--- | :--- | :--- |
| **Max Content Width** | Full-bleed viewport (`1440px` max on `#projects-section`), internal columns bounded via `ch` / `clamp` / `min(760px, 82vw)` | Full viewport (`390px`) |
| **Hero Padding** | `3vh 3vw` (`27px 43.2px`) | `3vh 3vw` (`25.32px 11.7px`), pill stack/copyright `2.2vh` & `4vw` |
| **About Padding & Grid** | `27px 43.2px 72px`; 3-col grid `1fr auto 1fr`, `gap: 4vw`, `.ma-left` `margin-left: 9rem` | Stacked 1-col centered (`max-width: 1024px`), `gap: 3rem`, `margin-left: 0` |
| **Projects Layout & Pin** | `height: 900px` inside `1793px` `.pin-spacer` (`padding-bottom: 893px`); horizontal flex track (`proj-intro-panel` `432px` + 3 cards `634px` wide each) | Unpinned vertical stack (`height: 1506px`), `padding: 6vh 5vw 8vh`, `gap: 8vh` |
| **Skills Height & Grid** | `height: 600vh` (`5400px`) outer wrapper; sticky inner `.sk-grid` `900px` (`cols: 322px 452px 407px`, `gap: 43.2px`, `padding: 0 86.4px`) | `height: 600vh` (`5064px`) outer wrapper; `.sk-grid` switches to 1-col centered, `.sk-curve` hidden (`<900px`), `padding-top: 4vh` |
| **Experience Height & Spacing** | `height: 3096px`; `.xp-cards` `padding: 70vh 0 40vh`; `.xp-card-slot` `sticky; top: 34vh; height: 78vh`; `.xp-card` `min(760px, 82vw) × clamp(280px, 34vh, 340px)` | `height: 1992px`; `.xp-cards` `padding: 50vh 0 30vh`; `.xp-card-slot` `height: max(52vh, 340px); top: 20vh`; `.xp-card` `90vw` wide (`padding: clamp(1.5rem, 6vw, 2.2rem)`) |
| **Contact + Footer Padding** | `min-height: 100vh` (`900px`), `padding: 34vh 1.5rem 8vh` (`306px 24px 72px`), `gap: clamp(4rem, 10vh, 8rem)` (`90px`) | `min-height: 100vh` (`844px`), `padding: 26vh 1.25rem 4rem` (`219px 20px 64px`), `gap: clamp(2.5rem, 8vh, 4rem)` (`64px`) |

---

## 2. Components

1. **Top Navigation Bar (`.mh-topbar`)**
   - Inside Hero (`position: static` / flex row, `justify-content: space-between`, `z-index: 3`), NOT sticky/fixed globally.
   - Top-left: `//CURIOUS AND CREATING` (`.mh-foot-tag`, `12px`, `800`, uppercase).
   - Top-right: 3 links `WORK`, `INFO`, `CONTACT` (`gap: 1.8rem` / `28.8px`, `13px`, `500`, uppercase, `opacity: 0.75`, hover `opacity: 1` over `0.25s ease`).
   - Mobile (`≤480px`): stacks into column (`flex-direction: column; align-items: flex-start; gap: 0.6rem`, nav gap `0.9rem`).
2. **Hero Stacked Pill Buttons (`.mh-pill-stack`)**
   - Positioned `absolute; right: 3vw; bottom: 3vh` (`gap: 0.6rem`), right-aligned vertical stack.
   - 1 round icon button (`42×42px`, resume download icon) + 3 pill links (`GitHub`, `LinkedIn`, `LeetCode`), `#0A0A0A` bg, `#EFEBE3` text, `border-radius: 999px`, `padding: 0.65em 1.4em`, hover `opacity: 0.82`.
3. **Animated Underline + Travelling Arrow CTA (`.ma-cta`, `.footer-cta`)**
   - Resting `1px` (`1.5px` in footer) underline in `rgba(10,10,10,0.25)` (`::after`); hover draws a solid `#0A0A0A` line from left to right (`::before`, `scaleX(0→1)`, `0.45s cubic-bezier(0.65, 0, 0.35, 1)`).
   - In About (`.ma-cta`), the `↗` icon has a duplicate glyph inside an `overflow: hidden` `1em×1em` box: on hover, the visible arrow slides out top-right (`translate(1.1em, -1.1em)`) while the second enters from bottom-left (`translate(-1.1em, 1.1em) → (0,0)`). In Footer (`.footer-cta`), the arrow nudges `translate(2px, -2px)`.
4. **Project Card (`.proj-card`) & Tech Chips**
   - Horizontal card (`width: 634px`, `padding: 27px 50.4px`), eyebrow (`01` | `DEVELOPER TOOLS · FULL STACK`), title (`57.6px`), outlined CTA (`VIEW LIVE ↗` or `COMING SOON` muted text), paragraph (`max-width: 436px`), wrapped row of `10px` chips (`bg: rgba(255,255,255,0.07)`, `border: 1px solid rgba(255,255,255,0.13)`, `border-radius: 3px`, `padding: 3.5px 8px`).
5. **Experience Card (`.xp-card`)**
   - Crisp `#FFFFFF` flat-corner (`border-radius: 0px`) card with `box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45)`, alternating static tilts (`-3.5deg`, `+2.5deg`, `-1.5deg`).
   - Top header row (`border-bottom: 1px solid rgba(10, 10, 10, 0.9)`, `padding-bottom: 1rem`) has bold role on left and year (`NOW` / `2025` / `2026`) on right; organization underneath in `#57534A`; row of 3 outlined pill tags (`border-radius: 999px`) below.
6. **`"Say hii"` Speech Bubble + Social Circle Row (`.footer-socials-block`)**
   - Black rounded notification pill (`bg: #0A0A0A`, `color: #FFF`, `border-radius: 14px`, `padding: 0.6em 1rem`, `box-shadow: 0 8px 20px rgba(10,10,10,0.18)`) with a clipped polygon tail (`clip-path: polygon(0 0, 100% 0, 15% 100%)`) pointing down toward 3 `44×44px` circular outlined SVG buttons (GitHub, LinkedIn, Instagram).
7. **Footer Bottom Crosses (`.footer-crosses`)**
   - Three small `+` glyphs spaced across the bottom (`font-size: 20px` edges, `13px` center, `color: rgba(10, 10, 10, 0.35)`).

---

## 3. Section-by-Section Layout

### 3.1 Hero (`100vh`)
- **Desktop (`1440px`)**: Warm cream `#EFEBE3`. Topbar (`//CURIOUS AND CREATING` left, `WORK INFO CONTACT` right). Center stage has huge two-line centered uppercase `PRANJAL THANGE` (`172.8px`). `star-3d.png` (`140×140px`) sits top-left of `"PRANJAL"` (`top: 9%; left: 13%`), `bolt-3d.png` (`160×160px`) sits lower-right (`bottom: 27%; right: 17%`). Bottom-center holds `.mh-photo` anchor (`173×230px`, `bottom: 12vh`), populated by the `position: fixed` portrait image (`rounded-[10px]`). Bottom-left: `©2026`; bottom-right: stacked dark pills.
- **Mobile (`390px`)**: Topbar stacks vertically on the left (`//CURIOUS AND CREATING` above `WORK INFO CONTACT`). Hero portrait `.mh-photo` is hidden (`display: none`) — portrait appears once statically inside About. `star-3d.png` (`39×39px`), `PRANJAL THANGE` (`46.8px`), and `bolt-3d.png` (`39×39px`) stack vertically centered (`flex-direction: column; position: static`).

![Desktop Hero](./inspo-screenshots/desktop-01-hero.png)
![Mobile Hero](./inspo-screenshots/mobile-01-hero.png)

### 3.2 About / Info (`100vh` desktop, auto on mobile)
- **Desktop (`1440px`)**: 3-column grid (`1fr auto 1fr`, `gap: 4vw`). Left column (offset `margin-left: 9rem`): `"Hey!"` (`72px`) + short bold intro (`14.4px`, `#2C2C28`). Center column: `220–320px` wide `3:4` anchor where the `position: fixed` portrait lands after its 3D scroll flip. Right column: two `19px` bio paragraphs + `Get in touch ↗` animated CTA.
- **Mobile (`390px`)**: Single centered column (`gap: 3rem`, `margin-left: 0`): `"Hey!"` + short intro → static color portrait (`220×293px`) → long bio paragraphs + CTA.

![Desktop Portrait Flip Transition](./inspo-screenshots/desktop-02-y648.png)
![Desktop About Settled & Projects Top](./inspo-screenshots/desktop-03-y1296.png)
![Mobile About](./inspo-screenshots/mobile-02-y608.png)

### 3.3 Projects (Pinned Horizontal on Desktop, Stacked Vertical on Mobile)
- **Desktop (`1440px`)**: Full-black `#000000` canvas with an animated blurred aurora gradient on the top-right (`radial-gradient` alpha mask). GSAP ScrollTrigger pins `#projects-section` (`900px` tall inside a `1793px` `.pin-spacer`, giving `893px` of pinned scroll travel). Left intro column (`432px` wide) displays `"Projects"` (`93.6px`) and a mini horizontal scroll bar + `SCROLL` label; `.proj-track` slides cards (`FlagIt`, `Lazarev Agency UI`, `Ido`) horizontally from right to left. Fixed at bottom (`5vh` from bottom, `6vw` sides): `1.5px` horizontal progress bar (`transform: scaleX(0→1)`) + `01 / 03` counter.
- **Mobile (`390px`)**: ScrollTrigger pinning is disabled (`max-width: 768px` / portrait `≤1024px`). `.proj-track` switches to a vertical column (`gap: 8vh`), hides `SCROLL` indicator and bottom `.proj-foot` progress bar/counter, and separates cards with `1px solid rgba(255,255,255,0.08)` top dividers.

![Desktop Projects 01](./inspo-screenshots/desktop-04-y1944.png)
![Desktop Projects 02](./inspo-screenshots/desktop-05-y2592.png)
![Desktop Projects 03](./inspo-screenshots/desktop-projects-frac-65.png)
![Mobile Projects](./inspo-screenshots/mobile-04-y1824.png)

### 3.4 Skills (`600vh` Scroll-Driven Sticky Dial)
- **Desktop (`1440px`)**: `#EFEBE3` section with `height: 600vh` (`5400px`) and a `position: sticky; top: 0; height: 100vh` inner `.sk-grid` (`322px` SVG arc column, `452px` active content panel, `407px` right spacer).
  - Left column renders an SVG circular arc (`380×1600px` shifted `top: -700px`) in `#C9C5BD` (`2.5px` stroke) overlaid by a dark `#151310` active progress path, with numbered circles (`01`–`06`) positioned along the curve. Active node scales to `72×72px` (`#151310` fill, `#F5F1E8` `19px` text) while inactive nodes are `56×56px` (`#EFEBE3` fill, `2px` border).
  - Middle column displays `CATEGORY 01..06` (`11px` uppercase), Playfair Display `700` category heading (`51.84px`), muted description (`13.68px`), and dark pill chips (`#151310` fill, `#F5F1E8` text).
- **Mobile (`390px`)**: Outer container stays `600vh` (`5064px`) with sticky `.sk-grid`, switching to 1 centered column and hiding `.sk-curve` (`display: none !important` below `900px`). Scrolling still cycles all 6 categories smoothly.

![Desktop Skills Category 01](./inspo-screenshots/desktop-07-y3888.png)
![Desktop Skills Category 03](./inspo-screenshots/desktop-09-y5184.png)
![Desktop Skills Category 06](./inspo-screenshots/desktop-13-y7776.png)
![Mobile Skills Category 01](./inspo-screenshots/mobile-06-y3040.png)

### 3.5 Experience (`#000000` Sticky Card Pile + Marquee)
- **Desktop (`1440px`)**: Black section (`3096px` tall). A zero-height sticky rail (`.xp-mark-wrap`) holds `.xp-mark-clip` (`top: 12vh; overflow: hidden`) containing `.xp-mark-track` with continuous `"WORK EXPERIENCE WORK EXPERIENCE"` (`216px`, `#FFFFFF`, `opacity: 0.06`). Below, `.xp-cards` (`padding: 70vh 0 40vh`) contains 3 `.xp-card-slot` sticky containers (`top: 34vh; height: 78vh`) so each tilted white card (`-3.5deg`, `+2.5deg`, `-1.5deg`) settles directly on top of the previous card as you scroll.
- **Mobile (`390px`)**: Section height `1992px`. Marquee shrinks (`117px`); card slots tighten to `top: 20vh; height: max(52vh, 340px)`; card headers stack role above year.

![Desktop Experience Cards 1 & 2](./inspo-screenshots/desktop-16-y9720.png)
![Desktop Experience Stacking](./inspo-screenshots/desktop-17-y10368.png)
![Desktop Experience Card 3](./inspo-screenshots/desktop-18-y11016.png)
![Mobile Experience Cards](./inspo-screenshots/mobile-16-y9120.png)

### 3.6 Contact + Footer (Animated Diagonal Slant Reveal)
- **Desktop (`1440px`)**: `.slant-track` wraps `.slant-stage` (`clip-path: polygon(0 <Y>px, 100% 0, 100% 100%, 0 100%)` interpolated on scroll from a flat/shallow cut to `0px 198px` diagonal before flattening/settling). Inside `.footer-contact` (`#EFEBE3`, `padding: 34vh 1.5rem 8vh`):
  - Left column: `"Got an idea?"` + `"Let's make it real."` (orange `#E85002` marker highlight), oversized email `pranjal.thange27@gmail.com` (`56px`), `Contact Now ↗` animated underline link.
  - Right column: `"Say hii"` black speech bubble with pointer tail above 3 `44px` circular outline icon buttons (GitHub, LinkedIn, Instagram).
  - Bottom edge: 3 subtle `+` crosses across the width.
- **Mobile (`390px`)**: Left-aligned vertical stack (`padding: 26vh 1.25rem 4rem`), `"Say hii"` bubble left-aligned above the 3 circular buttons.

![Desktop Contact & Footer](./inspo-screenshots/desktop-footer-bottom.png)
![Mobile Contact & Footer](./inspo-screenshots/mobile-19-y10944.png)

---

## 4. Animations & Interactions

| Area | Mechanism & Properties | Durations / Easings |
| :--- | :--- | :--- |
| **Global Smooth Scroll** | **Lenis** (`html.lenis`) synced with **GSAP ScrollTrigger** | Smooth wheel interpolation; native scroll restored cleanly |
| **Global Film Grain** | CSS `body::after` fixed overlay (`opacity: 0.035; z-index: 9999`) | Static inline SVG `feTurbulence` noise |
| **Custom Cursor** | Two `position: fixed` elements (`26×26px` ring with `1px solid rgba(255,255,255,0.85)` + `mix-blend-mode: difference`; inner `10px` uppercase `SPAN`). Hidden (`opacity: 0`) on Hero/general cream areas; ring fades in (`opacity: 1`, `transition: opacity 0.3s`, span `opacity 0.18s`) inside `#projects-section`. Disabled on touch via `(hover: none) and (pointer: coarse)` | `opacity` `0.3s` / `0.18s` |
| **Hero → About Portrait Bridge** | On desktop (`>480px`), `croppedimg.jpeg` (`position: fixed`, `perspective(700px)`) interpolates `rotateY(0deg → ~180deg)` + `rotateX` tilt while translating from `.mh-photo` (`bottom: 12vh` center) into `.ma-photo` (About center column) on scroll. Disabled on narrow mobile (`≤480px`). | Scroll-scrubbed |
| **Projects Horizontal Track & Reveals** | GSAP `ScrollTrigger` pins `#projects-section` (`pin-spacer` adds `893px` scroll range) and slides `.proj-track` left (`ease: "none"`). `.card-reveal` children fade/unblur/rise (`opacity: 0→1`, `translateY: 16px→0`, `filter: blur(6px→0px)`) as cards enter. Bottom bar fills via `transform: scaleX(0→1)`. | Scroll-scrubbed (`duration: 0`–`2.2`, `ease: "power3.out"` / `"power2.out"` / `"power4"` / `"expo"` detected in bundle) |
| **Projects Aurora Background** | `.aurora-flow` shifts `background-position: 50% 50% → 350% 50%` infinitely over `repeating-linear-gradient(100deg, ...)` with `blur(12px)` | `22s linear infinite` |
| **Skills Arc & Category Swap** | `600vh` wrapper + sticky `.sk-grid` rotates/slides numbered nodes `01`–`06` along the SVG arc (`getPointAtLength`) and draws the dark overlay path. Category changes transition `.sk-panel` (`opacity 0→1`, `translateY 16px→0`) and stagger `.sk-tag` chips (`opacity 0→1`, `translateY 10px→0`). | Scroll-driven transitions |
| **Experience Marquee & Sticky Stack** | `.xp-mark-track` loops `translate3d(0,0,0) → translate3d(-50%,0,0)` continuously (`animation: none` under `prefers-reduced-motion: reduce`). Cards pile on the same axis via `position: sticky; top: 34vh` slots inside `.xp-cards`. | `38s linear infinite` (marquee); native sticky scroll stacking (cards) |
| **Contact Slant Reveal** | `.slant-stage` animates `clip-path: polygon(0 <Y>px, 100% 0, 100% 100%, 0 100%)` dynamically with scroll (`Y` grows up to `198px` at desktop scroll bottom, `22vh` clearance built into padding). | Scroll-scrubbed |
| **Link & Button Micro-Interactions** | `.ma-cta` / `.footer-cta`: `::before` underline wipe `scaleX(0→1)` (`0.45s cubic-bezier(0.65, 0, 0.35, 1)`); dual-arrow travel (`0.35s cubic-bezier(0.65, 0, 0.35, 1)`). `.mh-nav-link` & `.mh-pill-btn`: opacity transitions (`0.25s ease`). `.proj-cta` & `.footer-social-icon`: solid fill invert (`0.2s`–`0.25s ease`). | `0.2s`–`0.45s` |

---

## 5. Libraries Detected

- **Next.js (App Router)** with `next/font` (`Playfair Display` + `Space Grotesk` WOFF2 bundles).
- **Lenis** smooth scrolling (`html.lenis` + JS chunk matches).
- **GSAP + ScrollTrigger** (`div.pin-spacer`, GSAP ease signatures `power3.out`, `power2.out`, `power4`, `expo`, `none` in bundled scripts).
- **Tailwind CSS v4** (`@layer utilities` utility classes alongside scoped `<style>` blocks per section).
- **No Framer Motion**, **No Three.js**, **No Lucide** runtime markers detected in the loaded JS chunks (SVG icons are inline paths).

---

## 6. Things Not Determined Confidently

1. **Exact `"03 / 03"` Counter Threshold:** `01 / 03` (`y=1944`) and `02 / 03` (`y=2592`) were directly observed in desktop screenshots, but our `frac=65%` capture (`y=2965`) had already passed the `pin-spacer` end (`y=2693`), so the exact progress percentage where `02 / 03` flips to `03 / 03` was not directly captured on screen.
2. **Skills Circle `01–06` Click Handlers:** Scroll-driven transitions through Categories `01 → 02 → 04 → 06` were confirmed via `window.scrollTo` probes (`scrollY = 3700..7800`), but click-to-jump behavior on the circular index nodes themselves was not verified because the automated selector matched a `01` label inside Projects instead of the Skills arc.
3. **Hero `star-3d.png` & `bolt-3d.png` Motion:** On `domcontentloaded`, `+350ms`, `+1550ms`, mousemove, and initial `220px` scroll, both `.mh-sparkle` and `.mh-bolt` computed static `opacity: 1`, `transform: none`, `animation: none`. If any subtle entrance animation runs before `domcontentloaded` evaluation or under specific conditions, it was not captured.
4. **Custom Cursor Inner `SPAN` Hover Text:** Moving the pointer into `#projects-section` revealed the `26×26px` `mix-blend-mode: difference` circle (`opacity: 1`), while its sibling `10px` uppercase `SPAN` remained `opacity: 0` at neutral coordinates `(650, 350)`. Whether hovering directly over a `.proj-card` or `.proj-cta` populates text (e.g., `"VIEW"`) inside that `SPAN` was not tested.
5. **Mid-Scroll Card JS Tweens in Experience:** Cards use CSS `position: sticky` slots and static inline rotations (`-3.5deg`, `2.5deg`, `-1.5deg`). Whether subtle JS scroll-scrubbed `scale` or `y` offsets occur as each card settles was not sampled frame-by-frame.

