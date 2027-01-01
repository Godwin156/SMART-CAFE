# Smart Café & Bakery

A responsive, fast-loading local café and bakery website built with semantic HTML5, modular CSS, and zero-dependency vanilla JavaScript.

## Features

- **5 focused pages** sharing one cached CSS/JS bundle: Home, Menu, Catering & Cakes, Our Story (with Gallery Lightbox), and Visit & Contact.
- **Live Open / Closed badge** calculated automatically from your configured opening hours, plus highlighted *Today* row on hours tables.
- **Interactive Menu** with category tabs, dietary filter pills (`Popular`, `Vegan`, `Gluten-Free`, `Nut-Free`), live keyword search, and print-friendly styling.
- **Pickup Order Bag** slide-out drawer with `localStorage` persistence, quantity controls, pickup time selector, subtotal/tax/total calculation, clipboard copy, WhatsApp handoff link, and demo order confirmation.
- **Validated Forms** for catering/custom cake inquiries, general contact messages, and footer newsletter signup.
- **Fast Load Speed** via preloaded WebP hero image (`fetchpriority="high"`), lazy-loaded below-the-fold media with explicit dimensions, deferred JavaScript, zero heavy frameworks, and a click-to-load map facade.
- **Local SEO & Accessibility** with `Bakery` JSON-LD structured data, Open Graph meta tags, `sitemap.xml`, `robots.txt`, `site.webmanifest`, skip-to-content links, keyboard navigation, and ARIA live regions.

## Quick Start

No `npm install` is required — the project has zero external dependencies.

```powershell
npm start
```

*(or `npm run dev`)*

Then open **http://127.0.0.1:3000** in your browser. Press `Ctrl+C` in the terminal to stop the server.

You can also open `index.html` directly in a browser, though running `npm start` gives the most accurate local preview.

## Project Structure

```text
SMART CAFE/
├── index.html              # Home page (hero, bestsellers, story, reviews, visit)
├── menu.html               # Filterable & searchable full menu
├── catering.html           # Catering packages, custom cakes & inquiry form
├── about.html              # Bakery story, daily timeline & lightbox gallery
├── contact.html            # Live hours, contact form, parking & map card
├── package.json            # npm start / dev scripts
├── vercel.json             # Vercel static hosting & cache headers
├── scripts/
│   └── server.js           # Zero-dependency local Node preview server
├── site.webmanifest        # Web app manifest
├── _headers                # Cache & security headers (Netlify / Cloudflare Pages)
├── robots.txt              # Search engine crawler instructions
├── sitemap.xml             # Site map for local SEO
└── assets/
    ├── css/
    │   ├── tokens.css      # Brand colors, fonts, spacing & radii
    │   ├── base.css        # Reset, typography, grids & utilities
    │   ├── components.css  # Header, footer, buttons, cards, cart drawer, lightbox
    │   └── pages.css       # Page-specific layouts & print menu styles
    ├── js/
    │   ├── data.js         # Central config: business details, hours, menu & gallery
    │   ├── app.js          # Nav drawer, live hours, cart bag, map facade, reveals
    │   ├── menu.js         # Category tabs, dietary filters & live search
    │   └── forms.js        # Form validation & accessible gallery lightbox
    └── images/             # Local optimized WebP photography + SVG logo/favicon
```

## Customizing Your Business

Most day-to-day updates live in **`assets/js/data.js`**:

- **Business info & contact:** update `business.name`, `address`, `phone`, `whatsappNumber`, `email`, `currency`, `taxRate`, and `mapQuery`.
- **Opening hours:** edit `business.hours` (`open` and `close` use 24-hour decimals, e.g., `7.5` = `7:30 AM`).
- **Menu items & prices:** add, remove, or edit objects inside `menu`.
- **Gallery photos:** replace files in `assets/images/` and update `gallery`.
- **Colors & fonts:** adjust CSS custom properties in **`assets/css/tokens.css`**.

When going live, also replace the placeholder `https://smartcafebakery.example` URLs in `index.html` (JSON-LD), `robots.txt`, and `sitemap.xml` with your real domain, and connect the catering/contact forms or pickup bag to your preferred backend (e.g., Formspree, Netlify Forms, Square, or Stripe).

## Deployment

This folder can be deployed directly as a static site (no build command required) on:

- **Netlify** — drag & drop the folder or connect the repo (automatically applies `_headers`).
- **Cloudflare Pages** — deploy with no build step (automatically applies `_headers`).
- **Vercel** — import the repo directly (auto-configured via `vercel.json`).
- **GitHub Pages** — enable under **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.

## Local Asset Credits

Photography stored locally in `assets/images/` uses royalty-free café and bakery images sourced from Unsplash and saved as optimized WebP files. Replace them anytime with your own shop photography.
