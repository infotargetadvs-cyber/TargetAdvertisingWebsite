# Complete Image & Visual Asset Inventory (`https://icpaas.ai/` → Target Advertising)

## Audit Summary
- **Reference Architecture:** `icpaas.ai` is a React + Tailwind SPA where most UI mockups, cards, and interactive simulators are built with HTML/CSS + Lucide icons (`<=48px`). Zero `<video>`, `<canvas>`, `<picture>`, or Lottie `.json` assets exist on the reference site.
- **Total Reference Raster/Media Assets Identified:**
  - **8 Product Architecture Illustrations (`1024×1024` / `1024×1018` PNG):** `rcsment.png`, `rcsImage1.png`, `bulk-sms-gateway.png`, `smart-voice-ivr.png`, `campaign-manager.png`, `real-time-analytics.png`, `missed-call-service.png`, `aggregator-partnership.png`
  - **7 Integration & Partner Logos:** `moengage.png`, `webengage.jpg`, `clevertap.png`, `zoho-quabe.png`, `zapier.webp`, `zoho-crm.png`, `woocommerce.webp`
  - **7 Smart Technology Vadodara Office/Event Photos (on `/about-us`):** `office_workspace.jpg`, `office_meeting.jpg`, `office_cabin.jpg`, `office_entrance.jpg`, `annual_day_11.jpg`, `ganesh_pooja.jpg`, plus 1 Unsplash team photo *(not reused on Target Advertising's Surat site)*
  - **64 Blog Cover Images (on `/blog`):** 44 `/internal/blog-images/blog-1..44`, 18 Unsplash URLs, 2 Giphy animated GIFs
  - **3 Broken CSS Background References (on reference site):** `/images/pabbly_bg.png`, `/images/zapier_bg.png`, `/images/shopify_bg.png` (return SPA 404 HTML on `icpaas.ai`)

## Local Asset Organization (`assets/images/`)
- `assets/images/logo.png` — Target Advertising transparent brand logo
- `assets/images/products/` — All 8 original `1024×1024` product architecture PNGs
- `assets/images/integrations/` — All 7 original partner/integration raster logos
- `assets/images/industries/`, `assets/images/blog/`, `assets/images/backgrounds/`, `assets/images/icons/`, `assets/images/screenshots/` — Organized project asset directories
