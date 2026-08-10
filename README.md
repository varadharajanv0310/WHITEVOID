<div align="center">
  
# 🌌 WHITEVOID

**High-Performance Static Marketing Site for Web Development & Local SEO**

[![No Dependencies](https://img.shields.io/badge/Dependencies-None-success.svg)](#)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow.svg)](#)
[![CSS3](https://img.shields.io/badge/CSS-3-blue.svg)](#)

</div>

<p align="center">
  A custom-built, statically generated marketing website tailored for Dubai's real estate and interior design studios. Implemented from the Claude Design export in <code>_design/WHITEVOID.dc.html</code>.
</p>

---

## ✨ Overview

**WHITEVOID** is built for pure performance and aesthetic excellence. It uses **no client-side frameworks and zero dependencies**. Node.js is utilized exclusively at build time to generate data-driven pages, ensuring the fastest possible load times and perfect SEO.

## 🚀 Getting Started

### Local Development

Preview the site locally using the custom dev server:

```bash
node dev-server.js
```

Then open [http://localhost:4173](http://localhost:4173) in your browser.

### Build Process

Regenerate all data-driven pages, `sitemap.xml`, and `robots.txt`:

```bash
node build.js
```

> **Tip:** Run this after editing `assets/js/whitevoid-details.js` (the content source of truth). The build script will warn you if any detail entry is orphaned (nothing links to it).

## 📂 Architecture & Layout

The project follows a strict separation of hand-authored and generated content:

```text
├── index.html                 # Home — hero, services, testimonials, pricing, contact
├── web-design-dubai.html      # Service landing page
├── local-seo-dubai.html       # Service landing page
├── privacy.html               # Generated
├── accessibility.html         # Generated
├── services/                  # Generated (*.html) — one per WV_DETAILS.services entry
├── pricing/                   # Generated (*.html) — one per WV_DETAILS.pricing entry
├── assets/
│   ├── css/whitevoid.css      # The complete design system
│   ├── js/whitevoid.js        # Core behavior: menu, tabs, haze, veil, form, step stage
│   ├── js/mesh-gradient.js    # WebGL background
│   └── js/whitevoid-details.js# Detail-page content — the source of truth
├── build.js                   # Page generator script
├── dev-server.js              # Local preview server
└── _design/                   # Original design export reference
```

- **Hand-authored:** `index.html`, `web-design-dubai.html`, `local-seo-dubai.html`. Edit these directly.
- **Generated:** Everything in `services/`, `pricing/`, `privacy.html`, and `accessibility.html`. **Do not edit these directly** — edit `build.js` for layout changes or `assets/js/whitevoid-details.js` for content updates, then rebuild.

> `build.js` extracts the background rig, header, and footer directly from `index.html` using the `<!-- #bg -->`, `<!-- #header -->`, and `<!-- #footer -->` markers. Ensure these markers remain in place.

## 🛠️ Pre-Launch Checklist

Before taking the site live, ensure the following steps are completed:

1. **Wire up the Contact Form**
   Open `assets/js/whitevoid.js` and configure the `FORM_ENDPOINT` (e.g., Formspree, Web3Forms, or a custom handler). Until set, it falls back to a `mailto:` link to prevent lost enquiries, but in-page success states and spam filtering require a real endpoint.

2. **Verify the Domain**
   The `ORIGIN` variable in `build.js` and all `<link rel="canonical">` / `og:url` tags in hand-authored pages default to `https://www.whitevoid.agency`. Update these to your production domain and rebuild.

3. **Update Legal Copy**
   `privacy.html` and `accessibility.html` currently contain placeholder text (e.g., `[enter relevant date]`, `[A / AA / AAA]`). Edit these templates inside `build.js`.

4. **Clean up Orphaned Pages**
   Ten entries in `whitevoid-details.js` represent process steps that are not linked from any card. They are generated as `noindex,follow` and omitted from the sitemap. Link to them or delete them — running `node build.js` will list them.

## 🎨 Technical Notes & Nuances

- **Advanced CSS Capabilities:** Rotating cards and button glows are powered by pure CSS using an `@property --wv-angle` conic gradient. Browsers without `@property` support (like Firefox < 128) gracefully degrade to a static rim.
- **Custom Desktop Scrolling:** Service detail pages do not scroll traditionally on desktop. Instead, the mouse wheel, arrow keys, and touch gestures advance a step counter while the step list translates. Below `940px` viewport width, this reverts to standard document scrolling.
- **Accessibility:** `prefers-reduced-motion` is fully respected, safely disabling the shader drift, reveal animations, price count-ups, and flip card effects for users who need it.
