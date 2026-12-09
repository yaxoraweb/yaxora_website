# Brand Identity 

## Coral, Cream & Periwinkle

**Base neutrals**

| Role                 | Hex       | Use                     |
| -------------------- | --------- | ----------------------- |
| Page background      | `#FFF9F6` | Primary background      |
| Card background      | `#FFFFFF` | Floating cards          |
| Dark mode background | `#222222` | From logo's dark lockup |
| Dark mode text       | `#FFF9F6` | Inverted                |

**Primary accent — Coral**

| Shade          | Hex       | Use                                      |
| -------------- | --------- | ---------------------------------------- |
| Accent — Base  | `#FF7448` | Primary CTAs, highlighted headline words |
| Accent — Dark  | `#E85C30` | Hover/pressed states                     |
| Accent — Light | `#FF9B78` | Secondary UI, chips                      |
| Accent — Tint  | `#FFE4D8` | Badges, subtle highlights                |

**Highlight — Periwinkle Blue***(**new — this is your "featured card" color, like the Nomu workflow example)*

| Shade                | Hex       | Use                                                                                                       |
| -------------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| Highlight — Base     | `#5468C4` | Icons, checkmarks, text sitting on the tint background                                                    |
| Highlight — Dark     | `#39428F` | Darker variant — stronger emphasis within a highlight card                                                |
| Highlight — Tint     | `#D3E1FF` | Featured/active card backgrounds — e.g. "How It Works," step highlights, the current-plan card in pricing |
| Highlight — Tint Alt | `#E8EFFF` | Lighter version for subtler sections                                                                      |

**Supporting neutrals**

| Shade    | Hex       | Use                        |
| -------- | --------- | -------------------------- |
| Gray 900 | `#222222` | Primary text               |
| Gray 600 | `#6B655F` | Secondary text, captions   |
| Gray 300 | `#E4DED7` | Card borders               |
| Gray 100 | `#F6F1EC` | Subtle section backgrounds |

**Semantic states**

| State   | Hex                          |
| ------- | ---------------------------- |
| Success | `#5A8A6B`                    |
| Warning | `#D9A441`                    |
| Error   | `#B23A2E`                    |
| Info    | `#5468C4`*(reuse highlight)* |

***

Typography: Palette 3



**Font families**

| Role              | Font                          | Source                     | Use                                                                     |
| ----------------- | ----------------------------- | -------------------------- | ----------------------------------------------------------------------- |
| Logo wordmark     | **Tan Mignon**                | Licensed (logo asset only) | The "yaxora" wordmark in the nav and footer, exported as SVG            |
| Headings and body | **Geist**                     | Google Fonts (free)        | Hero H1, section headings, body text, buttons, labels, forms, dashboard |
| Accent            | **Instrument Serif** (Italic) | Google Fonts (free)        | One highlighted word per headline                                       |
| Technical         | **Geist Mono**                | Google Fonts (free)        | Repository URLs, commit IDs, certificate IDs, code                      |

**Weights by element**

| Element                         | Font             | Weight                  |
| ------------------------------- | ---------------- | ----------------------- |
| Hero H1                         | Geist            | Medium (500)            |
| Section H2                      | Geist            | Medium (500)            |
| H3, card titles                 | Geist            | SemiBold (600)          |
| Testimonial quote               | Geist            | Medium (500)            |
| Accent word                     | Instrument Serif | Italic (400)            |
| Body text                       | Geist            | Regular (400)           |
| Buttons, tabs, labels           | Geist            | Medium (500)            |
| Status badges (MET, VERIFIED)   | Geist            | SemiBold (600)          |
| Attribution, captions, metadata | Geist            | Regular (400), Gray 600 |
| Repo URL, IDs, code             | Geist Mono       | Regular (400)           |

**Type scale (desktop, with mobile in brackets)**

| Style                     | Size                    | Line height | Letter spacing |
| ------------------------- | ----------------------- | ----------- | -------------- |
| Hero H1                   | 72px (40px)             | 1.04        | -0.035em       |
| H2                        | 46px (30px)             | 1.1         | -0.03em        |
| H3                        | 24px (20px)             | 1.2         | -0.02em        |
| Testimonial quote         | 38px (24px)             | 1.22        | -0.025em       |
| Accent word               | 1.08 × surrounding size | inherits    | -0.01em        |
| Body large (hero subtext) | 20px (17px)             | 1.6         | 0              |
| Body                      | 16px                    | 1.6         | 0              |
| Button / label            | 15px                    | 1.2         | 0              |
| Caption / attribution     | 14px                    | 1.5         | 0              |
| Mono (URLs, IDs)          | 14px                    | 1.4         | 0              |

Use `clamp()` for the H1, H2 and quote sizes so they scale smoothly. The accent word is set slightly larger than the line because Instrument Serif has a smaller x-height than Geist, and this keeps the two visually level.

**Color pairing for text**

| Text                     | Color                    |
| ------------------------ | ------------------------ |
| Headings, quotes         | Gray 900 `#222222`       |
| Accent word              | Accent Base `#FF7448`    |
| Body                     | Gray 600 `#6B655F`       |
| Attribution, captions    | Gray 600 `#6B655F`       |
| Text on periwinkle cards | Highlight Dark `#39428F` |
| Mono text                | Gray 900 `#222222`       |

**Accent word usage**

| Where                          | Rule                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------- |
| Hero H1                        | Always: "Practical experience. Built by *you.*"                               |
| Section H2                     | Optional, once per page at most, on the section that carries the main message |
| Testimonials, cards, dashboard | Never                                                                         |
| Mobile                         | Same as desktop, no size change beyond the scale above                        |

**Rules**

* Tan Mignon appears only in the logo, never in headings or body copy.
* One accent word per headline, in italic Instrument Serif and coral. Never two, and never a whole phrase.
* The dashboard uses Geist and Geist Mono only. No accent serif in functional screens.
* Headings stay at Medium (500), with SemiBold (600) reserved for H3 and badges.
* Tight negative letter spacing applies to large headings only. Body and small text stay at 0.
* Instrument Serif has no bold. Never apply faux-bold to it.

**Fallbacks**

| Font             | Fallback stack                                     |
| ---------------- | -------------------------------------------------- |
| Geist            | `system-ui, -apple-system, "Segoe UI", sans-serif` |
| Instrument Serif | `Georgia, "Times New Roman", serif`                |
| Geist Mono       | `ui-monospace, "SF Mono", Menlo, monospace`        |

**Loading (Next.js)**

```
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono" });
const accent = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-accent",
});

```

```
h1 { font-family: var(--font-sans); font-weight: 500; letter-spacing: -0.035em; line-height: 1.04; }
.accent { font-family: var(--font-accent); font-style: italic; font-size: 1.08em; color: #FF7448; letter-spacing: -0.01em; }

```

```
<h1>Practical experience. Built by <span class="accent">you.</span></h1>

```

***

Geist is wider than Inter Tight, so the hero headline may wrap earlier than in your last screenshot. Check the line break at desktop and mobile widths after switching, and reduce the H1 size by a few pixels if "Practical experience." no longer fits on one line.
